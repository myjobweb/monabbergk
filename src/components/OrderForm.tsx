import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { ShoppingCart, Truck, MapPin, Phone, User, Minus, Plus, Loader2, CheckCircle } from "lucide-react";
import { z } from "zod";

const orderSchema = z.object({
  fullName: z.string().trim().min(2, "নাম অন্তত ২ অক্ষরের হতে হবে").max(100, "নাম ১০০ অক্ষরের বেশি হতে পারবে না"),
  mobileNumber: z.string().trim().regex(/^01[3-9]\d{8}$/, "সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)"),
  fullAddress: z.string().trim().min(10, "সম্পূর্ণ ঠিকানা দিন").max(500, "ঠিকানা ৫০০ অক্ষরের বেশি হতে পারবে না"),
  deliveryArea: z.enum(["inside_dhaka", "outside_dhaka"], { required_error: "এলাকা নির্বাচন করুন" }),
  quantity: z.number().min(1, "অন্তত ১টি বই অর্ডার করুন").max(50, "সর্বোচ্চ ৫০টি বই অর্ডার করতে পারবেন"),
});

const BOOK_PRICE = 400;
const DELIVERY_INSIDE_DHAKA = 60;
const DELIVERY_OUTSIDE_DHAKA = 120;

const OrderForm = () => {
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [fullAddress, setFullAddress] = useState("");
  const [deliveryArea, setDeliveryArea] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const deliveryCharge = deliveryArea === "inside_dhaka" ? DELIVERY_INSIDE_DHAKA : 
                         deliveryArea === "outside_dhaka" ? DELIVERY_OUTSIDE_DHAKA : 0;
  const bookTotal = BOOK_PRICE * quantity;
  const totalPrice = bookTotal + deliveryCharge;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const result = orderSchema.safeParse({
      fullName,
      mobileNumber,
      fullAddress,
      deliveryArea,
      quantity,
    });

    if (!result.success) {
      const firstError = result.error.errors[0];
      toast({
        title: "ভুল তথ্য",
        description: firstError.message,
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Use Edge Function for rate-limited order creation
      const { data, error } = await supabase.functions.invoke("create-order", {
        body: {
          full_name: fullName.trim(),
          mobile_number: mobileNumber.trim(),
          full_address: fullAddress.trim(),
          delivery_area: deliveryArea as "inside_dhaka" | "outside_dhaka",
          quantity,
          book_price: BOOK_PRICE,
          delivery_charge: deliveryCharge,
          total_price: totalPrice,
        },
      });

      if (error) throw error;
      
      // Check for rate limiting or validation errors from the edge function
      if (data?.error) {
        throw new Error(data.error);
      }

      setIsSuccess(true);
      toast({
        title: "অর্ডার সফল!",
        description: "আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে। শীঘ্রই আপনার সাথে যোগাযোগ করা হবে।",
      });

      // Reset form
      setFullName("");
      setMobileNumber("");
      setFullAddress("");
      setDeliveryArea("");
      setQuantity(1);
      
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "অর্ডার সম্পন্ন করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।";
      toast({
        title: "সমস্যা হয়েছে",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-secondary/30" id="order-form">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              এখনই <span className="text-primary">অর্ডার করুন</span>
            </h2>
            <p className="text-muted-foreground">
              নিচের ফর্মটি পূরণ করে আজই আপনার কপি বুক করুন
            </p>
          </div>

          <div className="bg-card rounded-3xl shadow-card p-6 md:p-10 border border-border/50">
            {isSuccess ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-success/10 flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 text-success" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">অর্ডার সফল!</h3>
                <p className="text-muted-foreground">
                  আপনার অর্ডার গ্রহণ করা হয়েছে। শীঘ্রই আপনার সাথে যোগাযোগ করা হবে।
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="flex items-center gap-2 text-foreground">
                    <User className="w-4 h-4 text-primary" />
                    সম্পূর্ণ নাম
                  </Label>
                  <Input
                    id="fullName"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="আপনার নাম লিখুন"
                    className="h-12"
                    required
                    maxLength={100}
                  />
                </div>

                {/* Mobile */}
                <div className="space-y-2">
                  <Label htmlFor="mobileNumber" className="flex items-center gap-2 text-foreground">
                    <Phone className="w-4 h-4 text-primary" />
                    মোবাইল নম্বর
                  </Label>
                  <Input
                    id="mobileNumber"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="h-12"
                    required
                    maxLength={11}
                  />
                </div>

                {/* Address */}
                <div className="space-y-2">
                  <Label htmlFor="fullAddress" className="flex items-center gap-2 text-foreground">
                    <MapPin className="w-4 h-4 text-primary" />
                    সম্পূর্ণ ঠিকানা
                  </Label>
                  <Input
                    id="fullAddress"
                    value={fullAddress}
                    onChange={(e) => setFullAddress(e.target.value)}
                    placeholder="বাড়ি, রাস্তা, এলাকা, জেলা"
                    className="h-12"
                    required
                    maxLength={500}
                  />
                </div>

                {/* Delivery Area */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-foreground">
                    <Truck className="w-4 h-4 text-primary" />
                    ডেলিভারি এলাকা
                  </Label>
                  <Select value={deliveryArea} onValueChange={setDeliveryArea} required>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="এলাকা নির্বাচন করুন" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="inside_dhaka">রংপুরের ভেতরে (৳{DELIVERY_INSIDE_DHAKA})</SelectItem>
                      <SelectItem value="outside_dhaka">রংপুরের বাইরে (৳{DELIVERY_OUTSIDE_DHAKA})</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Quantity */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-foreground">
                    <ShoppingCart className="w-4 h-4 text-primary" />
                    পরিমাণ
                  </Label>
                  <div className="flex items-center gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="text-2xl font-bold text-foreground w-12 text-center">
                      {quantity}
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.min(50, quantity + 1))}
                      disabled={quantity >= 50}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Price Summary */}
                <div className="bg-secondary/50 rounded-2xl p-6 space-y-3">
                  <div className="flex justify-between text-foreground">
                    <span>বইয়ের মূল্য ({quantity}টি × ৳{BOOK_PRICE})</span>
                    <span className="font-semibold">৳{bookTotal}</span>
                  </div>
                  <div className="flex justify-between text-foreground">
                    <span>ডেলিভারি চার্জ</span>
                    <span className="font-semibold">
                      {deliveryArea ? `৳${deliveryCharge}` : "—"}
                    </span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between text-xl font-bold text-primary">
                    <span>সর্বমোট</span>
                    <span>৳{deliveryArea ? totalPrice : bookTotal}</span>
                  </div>
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  variant="hero"
                  size="xl"
                  className="w-full"
                  disabled={isSubmitting || !deliveryArea}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      অর্ডার হচ্ছে...
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-5 h-5" />
                      অর্ডার কনফার্ম করুন
                    </>
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  ক্যাশ অন ডেলিভারি • ২-৫ কার্যদিবসের মধ্যে ডেলিভারি
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderForm;
