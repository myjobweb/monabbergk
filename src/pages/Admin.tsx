import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { 
  BookOpen, 
  LogOut, 
  Package, 
  TrendingUp, 
  Download, 
  Loader2,
  RefreshCw,
  Clock,
  CheckCircle,
  Truck,
  XCircle
} from "lucide-react";
import type { Database } from "@/integrations/supabase/types";

type Order = Database["public"]["Tables"]["orders"]["Row"];
type OrderStatus = Database["public"]["Enums"]["order_status"];

const statusConfig: Record<OrderStatus, { label: string; icon: typeof Clock; color: string }> = {
  pending: { label: "পেন্ডিং", icon: Clock, color: "bg-warning/10 text-warning border-warning/20" },
  confirmed: { label: "কনফার্মড", icon: CheckCircle, color: "bg-info/10 text-info border-info/20" },
  delivered: { label: "ডেলিভারড", icon: Truck, color: "bg-success/10 text-success border-success/20" },
  cancelled: { label: "বাতিল", icon: XCircle, color: "bg-destructive/10 text-destructive border-destructive/20" },
};

const Admin = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session) {
        navigate("/admin/login");
      } else {
        setTimeout(() => {
          checkAdminAndLoad(session.user.id);
        }, 0);
      }
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/admin/login");
      } else {
        checkAdminAndLoad(session.user.id);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const checkAdminAndLoad = async (userId: string) => {
    try {
      const { data: roleData, error: roleError } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .eq("role", "admin")
        .maybeSingle();

      if (roleError || !roleData) {
        await supabase.auth.signOut();
        navigate("/admin/login");
        return;
      }

      setIsCheckingAuth(false);
      loadOrders();
    } catch (error) {
      navigate("/admin/login");
    }
  };

  const loadOrders = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setOrders(data || []);
    } catch (error) {
      toast({
        title: "সমস্যা হয়েছে",
        description: "অর্ডার লোড করা যায়নি",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    setUpdatingOrderId(orderId);
    try {
      const { error } = await supabase
        .from("orders")
        .update({ status })
        .eq("id", orderId);

      if (error) throw error;

      setOrders(orders.map(order => 
        order.id === orderId ? { ...order, status } : order
      ));

      toast({
        title: "সফল!",
        description: "অর্ডার স্ট্যাটাস আপডেট হয়েছে",
      });
    } catch (error) {
      toast({
        title: "সমস্যা হয়েছে",
        description: "স্ট্যাটাস আপডেট করা যায়নি",
        variant: "destructive",
      });
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  const exportToExcel = () => {
    const headers = ["তারিখ", "নাম", "মোবাইল", "ঠিকানা", "এলাকা", "পরিমাণ", "মোট", "স্ট্যাটাস"];
    const rows = orders.map(order => [
      new Date(order.created_at).toLocaleDateString("bn-BD"),
      order.full_name,
      order.mobile_number,
      order.full_address,
      order.delivery_area === "inside_dhaka" ? "ঢাকা" : "ঢাকার বাইরে",
      order.quantity.toString(),
      `৳${order.total_price}`,
      statusConfig[order.status].label
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(","))
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `orders_${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
  };

  // Stats
  const totalOrders = orders.length;
  const totalSales = orders
    .filter(o => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total_price, 0);
  const pendingOrders = orders.filter(o => o.status === "pending").length;
  const deliveredOrders = orders.filter(o => o.status === "delivered").length;

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <BookOpen className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-foreground">এডমিন প্যানেল</span>
            </div>
            <Button variant="ghost" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              লগআউট
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Package className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{totalOrders}</div>
                <div className="text-sm text-muted-foreground">মোট অর্ডার</div>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-success" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">৳{totalSales}</div>
                <div className="text-sm text-muted-foreground">মোট বিক্রয়</div>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-warning" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{pendingOrders}</div>
                <div className="text-sm text-muted-foreground">পেন্ডিং</div>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-info/10 flex items-center justify-center">
                <Truck className="w-6 h-6 text-info" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{deliveredOrders}</div>
                <div className="text-sm text-muted-foreground">ডেলিভারড</div>
              </div>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden">
          <div className="p-4 md:p-6 border-b border-border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-xl font-bold text-foreground">অর্ডার তালিকা</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={loadOrders}>
                <RefreshCw className="w-4 h-4 mr-2" />
                রিফ্রেশ
              </Button>
              <Button variant="outline" size="sm" onClick={exportToExcel}>
                <Download className="w-4 h-4 mr-2" />
                এক্সপোর্ট
              </Button>
            </div>
          </div>

          {isLoading ? (
            <div className="p-12 text-center">
              <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
            </div>
          ) : orders.length === 0 ? (
            <div className="p-12 text-center text-muted-foreground">
              কোনো অর্ডার নেই
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>তারিখ</TableHead>
                    <TableHead>নাম</TableHead>
                    <TableHead>মোবাইল</TableHead>
                    <TableHead className="hidden md:table-cell">ঠিকানা</TableHead>
                    <TableHead>পরিমাণ</TableHead>
                    <TableHead>মোট</TableHead>
                    <TableHead>স্ট্যাটাস</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => {
                    const status = statusConfig[order.status];
                    const StatusIcon = status.icon;
                    return (
                      <TableRow key={order.id}>
                        <TableCell className="text-sm">
                          {new Date(order.created_at).toLocaleDateString("bn-BD")}
                        </TableCell>
                        <TableCell className="font-medium">{order.full_name}</TableCell>
                        <TableCell>{order.mobile_number}</TableCell>
                        <TableCell className="hidden md:table-cell max-w-[200px] truncate">
                          {order.full_address}
                        </TableCell>
                        <TableCell>{order.quantity}</TableCell>
                        <TableCell className="font-semibold">৳{order.total_price}</TableCell>
                        <TableCell>
                          <Select
                            value={order.status}
                            onValueChange={(value) => updateOrderStatus(order.id, value as OrderStatus)}
                            disabled={updatingOrderId === order.id}
                          >
                            <SelectTrigger className="w-[140px]">
                              {updatingOrderId === order.id ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                              ) : (
                                <SelectValue>
                                  <Badge variant="outline" className={status.color}>
                                    <StatusIcon className="w-3 h-3 mr-1" />
                                    {status.label}
                                  </Badge>
                                </SelectValue>
                              )}
                            </SelectTrigger>
                            <SelectContent>
                              {(Object.keys(statusConfig) as OrderStatus[]).map((s) => {
                                const config = statusConfig[s];
                                const Icon = config.icon;
                                return (
                                  <SelectItem key={s} value={s}>
                                    <div className="flex items-center gap-2">
                                      <Icon className="w-4 h-4" />
                                      {config.label}
                                    </div>
                                  </SelectItem>
                                );
                              })}
                            </SelectContent>
                          </Select>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Admin;
