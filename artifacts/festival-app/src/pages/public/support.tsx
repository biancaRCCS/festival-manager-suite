import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCreateContributionCheckout } from "@workspace/api-client-react";
import { PublicLayout } from "@/components/layout/public-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

/*
 * TEMPORARY CHRISTMAS CONCERT VERSION — Original Romanian Festival copy & amounts saved below for restoring after the concert:
 *
 * const PRESETS = [50, 100, 200, 500];
 * defaultValues: { name: "", email: "", amount: 100, preset: "100" }
 *
 * <PublicLayout
 *   title="25 Years and Counting"
 *   subtitle="Since 2001, this community has built something worth continuing. Contributions help us keep building — this festival, and the events that follow."
 * >
 * (Default PublicLayout header uses navy bg-secondary and /festival-dancers-navy@120.png)
 * Preset grid was: grid-cols-2 md:grid-cols-5 gap-3, button label: $${preset}
 */
const PRESETS = [
  { label: "Bronze $100", amount: 100 },
  { label: "Silver $275", amount: 275 },
  { label: "Gold $500", amount: 500 },
];

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  amount: z.coerce.number().min(5, "Minimum contribution is $5"),
  preset: z.string().optional(),
});

export default function SupportPage() {
  const [isOther, setIsOther] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      amount: 100,
      preset: "100",
    },
  });

  const createCheckout = useCreateContributionCheckout();

  function onSubmit(values: z.infer<typeof formSchema>) {
    createCheckout.mutate({
      data: {
        name: values.name,
        email: values.email,
        amount: values.amount,
      }
    }, {
      onSuccess: (data) => {
        window.location.href = data.checkoutUrl;
      },
      onError: () => {
        toast({
          title: "Unable to start payment",
          description: "Please check your details and try again.",
          variant: "destructive",
        });
      },
    });
  }

  const currentPreset = form.watch("preset");
  const isPending = createCheckout.isPending;

  return (
    <PublicLayout
      title="Sărbătoarea Colindului"
      containerClassName="bg-white"
      titleClassName="font-wordmark font-normal text-[59px] text-primary-border"
      headerClassName="bg-[#7A1222]"
      brandLabel="Romanian Community Center of Sacramento"
      logoSrc={`${import.meta.env.BASE_URL.replace(/\/$/, "")}/sarbatoarea-colindului-tree@160.png`}
      logoAlt="Sărbătoarea Colindului – embroidered Christmas tree logo"
      logoClassName="h-11 w-auto bg-white rounded-sm p-0.5 shadow-sm"
      beforeTitle={
        <img
          src={`${import.meta.env.BASE_URL.replace(/\/$/, "")}/sarbatoarea-colindului-ornaments.png`}
          alt=""
          aria-hidden="true"
          className="w-full h-auto mb-6 select-none pointer-events-none"
        />
      }
      footer={
        <footer className="bg-secondary text-white/60 text-xs text-center py-6 tracking-wide">
          <div className="flex justify-center mb-4">
            <img
              src={`${import.meta.env.BASE_URL.replace(/\/$/, "")}/rccs-logo-white@96.png`}
              alt="Romanian Community Center of Sacramento logo"
              className="h-14 w-auto"
            />
          </div>
          <div>Romanian Community Center of Sacramento &copy; {new Date().getFullYear()}</div>
        </footer>
      }
    >
      <div className="-mt-6 mb-8 space-y-4">
        <p className="font-serif md:text-2xl font-semibold text-[28px] text-secondary">
          A Celebration of Romanian Christmas Carols
        </p>
        <p className="text-muted-foreground text-[19px]">
          Our Christmas concert is our gift to the community: free &amp; open to all, celebrating Romanian traditions handed down through the ages. If our concerts bring you joy, we&apos;d be honored to have you join us as a sponsor &amp; help pass these traditions on to the next generation. We&apos;re truly grateful for your support!
        </p>
        <p className="text-sm md:text-base font-medium text-foreground">
          Saturday, December 12, 2026 • 6:00 PM         •      7800 Wonder St, Citrus Heights, CA 95610
        </p>
      </div>
      <Card className="border-t-4 border-t-[#7A1222] shadow-lg bg-white">
        <CardContent className="p-8 md:p-10">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

              <div className="space-y-4">
                <FormLabel className="text-base font-semibold text-foreground">Select an amount</FormLabel>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {PRESETS.map((preset) => (
                    <button
                      key={preset.amount}
                      type="button"
                      onClick={() => {
                        setIsOther(false);
                        form.setValue("preset", String(preset.amount));
                        form.setValue("amount", preset.amount);
                        form.clearErrors("amount");
                      }}
                      className={cn(
                        "h-14 px-3 rounded-md border text-sm sm:text-base font-medium transition-colors flex items-center justify-center text-center whitespace-nowrap",
                        currentPreset === String(preset.amount) && !isOther
                          ? "border-[#7A1222] text-white shadow-sm bg-primary-border"
                          : "border-input bg-stone-50 hover:bg-stone-100 text-foreground"
                      )}
                    >
                      {preset.label}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => {
                      setIsOther(true);
                      form.setValue("preset", "other");
                      if (PRESETS.some((p) => p.amount === form.getValues("amount"))) {
                        form.setValue("amount", "" as any);
                      }
                    }}
                    className={cn(
                      "h-14 px-3 rounded-md border text-sm sm:text-base font-medium transition-colors flex items-center justify-center",
                      isOther
                        ? "border-[#7A1222] text-white shadow-sm bg-primary-border"
                        : "border-input hover:bg-stone-100 bg-secondary text-border"
                    )}
                  >
                    {/* Original Romanian Festival label: Other */}
                    Donate
                  </button>
                </div>
              </div>

              {isOther && (
                <FormField
                  control={form.control}
                  name="amount"
                  render={({ field }) => (
                    <FormItem>
                      {/* Original Romanian Festival label: Custom Amount ($) */}
                      <FormLabel>Your Donation ($)</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          min="5" 
                          step="0.01"
                          placeholder="Other amount" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              <div className="space-y-4 pt-4 border-t">
                <FormLabel className="text-base font-semibold text-foreground">Your Details</FormLabel>
                <p className="text-sm text-muted-foreground mb-4">Required for your tax receipt.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-14 text-base font-bold tracking-wide uppercase mt-4 bg-[#7A1222] hover:bg-[#5E0E1A] text-white"
                disabled={isPending}
              >
                {isPending ? "Processing..." : "Continue to Payment"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </PublicLayout>
  );
}
