import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// In-memory rate limiting (resets on function cold start)
// For production, consider using Redis or database-based rate limiting
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT = 5; // Max 5 orders per window
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour window

function getClientIdentifier(req: Request): string {
  // Use forwarded IP or fallback to a hash of headers
  const forwardedFor = req.headers.get("x-forwarded-for");
  const realIp = req.headers.get("x-real-ip");
  const cfConnectingIp = req.headers.get("cf-connecting-ip");
  
  return forwardedFor?.split(",")[0]?.trim() || realIp || cfConnectingIp || "unknown";
}

function isRateLimited(identifier: string): boolean {
  const now = Date.now();
  const attempts = rateLimitMap.get(identifier) || [];
  
  // Filter to only recent attempts within the window
  const recentAttempts = attempts.filter((timestamp) => now - timestamp < RATE_WINDOW_MS);
  
  // Update the map with cleaned data
  rateLimitMap.set(identifier, recentAttempts);
  
  return recentAttempts.length >= RATE_LIMIT;
}

function recordAttempt(identifier: string): void {
  const now = Date.now();
  const attempts = rateLimitMap.get(identifier) || [];
  attempts.push(now);
  rateLimitMap.set(identifier, attempts);
}

// Validation schema matching client-side
function validateOrder(data: unknown): { valid: boolean; error?: string; data?: OrderData } {
  if (!data || typeof data !== "object") {
    return { valid: false, error: "Invalid request body" };
  }

  const order = data as Record<string, unknown>;

  // Validate full_name
  if (typeof order.full_name !== "string") {
    return { valid: false, error: "নাম প্রয়োজন" };
  }
  const fullName = order.full_name.trim();
  if (fullName.length < 2 || fullName.length > 100) {
    return { valid: false, error: "নাম ২-১০০ অক্ষরের মধ্যে হতে হবে" };
  }

  // Validate mobile_number
  if (typeof order.mobile_number !== "string") {
    return { valid: false, error: "মোবাইল নম্বর প্রয়োজন" };
  }
  const mobileNumber = order.mobile_number.trim();
  const mobileRegex = /^01[3-9]\d{8}$/;
  if (!mobileRegex.test(mobileNumber)) {
    return { valid: false, error: "সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)" };
  }

  // Validate full_address
  if (typeof order.full_address !== "string") {
    return { valid: false, error: "ঠিকানা প্রয়োজন" };
  }
  const fullAddress = order.full_address.trim();
  if (fullAddress.length < 10 || fullAddress.length > 500) {
    return { valid: false, error: "ঠিকানা ১০-৫০০ অক্ষরের মধ্যে হতে হবে" };
  }

  // Validate delivery_area
  if (order.delivery_area !== "inside_dhaka" && order.delivery_area !== "outside_dhaka") {
    return { valid: false, error: "ডেলিভারি এলাকা নির্বাচন করুন" };
  }
  const deliveryArea = order.delivery_area;

  // Validate quantity
  if (typeof order.quantity !== "number" || !Number.isInteger(order.quantity)) {
    return { valid: false, error: "সঠিক পরিমাণ দিন" };
  }
  const quantity = order.quantity;
  if (quantity < 1 || quantity > 50) {
    return { valid: false, error: "পরিমাণ ১-৫০ এর মধ্যে হতে হবে" };
  }

  // Validate prices
  const bookPrice = 400; // Fixed book price
  const deliveryCharge = deliveryArea === "inside_dhaka" ? 60 : 120;
  const expectedTotal = bookPrice * quantity + deliveryCharge;

  // Verify total_price matches expected calculation
  if (typeof order.total_price !== "number" || order.total_price !== expectedTotal) {
    return { valid: false, error: "মূল্য গণনায় সমস্যা" };
  }

  if (typeof order.delivery_charge !== "number" || order.delivery_charge !== deliveryCharge) {
    return { valid: false, error: "ডেলিভারি চার্জ সঠিক নয়" };
  }

  if (typeof order.book_price !== "number" || order.book_price !== bookPrice) {
    return { valid: false, error: "বইয়ের মূল্য সঠিক নয়" };
  }

  return {
    valid: true,
    data: {
      full_name: fullName,
      mobile_number: mobileNumber,
      full_address: fullAddress,
      delivery_area: deliveryArea,
      quantity,
      book_price: bookPrice,
      delivery_charge: deliveryCharge,
      total_price: expectedTotal,
    },
  };
}

interface OrderData {
  full_name: string;
  mobile_number: string;
  full_address: string;
  delivery_area: "inside_dhaka" | "outside_dhaka";
  quantity: number;
  book_price: number;
  delivery_charge: number;
  total_price: number;
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  // Only allow POST
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    // Get client identifier for rate limiting
    const clientId = getClientIdentifier(req);
    console.log(`Order attempt from client: ${clientId}`);

    // Check rate limit
    if (isRateLimited(clientId)) {
      console.log(`Rate limit exceeded for client: ${clientId}`);
      return new Response(
        JSON.stringify({
          error: "অনেক বেশি অনুরোধ। অনুগ্রহ করে কিছুক্ষণ পরে আবার চেষ্টা করুন।",
        }),
        {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Parse and validate request body
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const validation = validateOrder(body);
    if (!validation.valid || !validation.data) {
      console.log(`Validation failed: ${validation.error}`);
      return new Response(JSON.stringify({ error: validation.error }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Record the attempt for rate limiting
    recordAttempt(clientId);

    // Create Supabase client with service role for inserting orders
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Insert order into database
    const { data, error } = await supabase
      .from("orders")
      .insert(validation.data)
      .select()
      .single();

    if (error) {
      console.error("Database error:", error);
      return new Response(
        JSON.stringify({ error: "অর্ডার সংরক্ষণে সমস্যা হয়েছে" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    console.log(`Order created successfully: ${data.id}`);

    return new Response(
      JSON.stringify({ success: true, orderId: data.id }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Unexpected error:", error);
    return new Response(
      JSON.stringify({ error: "একটি ত্রুটি ঘটেছে" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
