import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const reviewSchema = z.object({
  name: z.string().trim().min(1, "Введите имя").max(100),
  phone: z.string().trim().min(1, "Введите телефон").max(20),
  email: z.string().trim().email("Введите корректный email").max(255),
  text: z.string().trim().min(1, "Введите отзыв").max(2000),
});

type ReviewForm = z.infer<typeof reviewSchema>;

export default function ReviewFormModal() {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [ratingError, setRatingError] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ReviewForm>({
    resolver: zodResolver(reviewSchema),
  });

  const onSubmit = (data: ReviewForm) => {
    if (rating === 0) {
      setRatingError(true);
      return;
    }
    console.log("Review submitted:", { ...data, rating });
    toast.success("Спасибо за ваш отзыв!");
    reset();
    setRating(0);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="luxury" size="lg">Оставить отзыв</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">Оставить отзыв</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <div>
            <Label htmlFor="review-name">Ваше имя *</Label>
            <Input id="review-name" {...register("name")} className="mt-1" />
            {errors.name && <p className="text-destructive text-xs mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <Label htmlFor="review-phone">Ваш телефон *</Label>
            <Input id="review-phone" type="tel" {...register("phone")} className="mt-1" />
            {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone.message}</p>}
          </div>
          <div>
            <Label htmlFor="review-email">Ваш e-mail *</Label>
            <Input id="review-email" type="email" {...register("email")} className="mt-1" />
            {errors.email && <p className="text-destructive text-xs mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <Label>Оценка *</Label>
            <div className="flex gap-1 mt-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => { setRating(star); setRatingError(false); }}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className={cn(
                    "text-3xl transition-colors",
                    (hoverRating || rating) >= star ? "text-accent" : "text-muted-foreground/30"
                  )}
                >
                  ★
                </button>
              ))}
            </div>
            {ratingError && <p className="text-destructive text-xs mt-1">Выберите оценку</p>}
          </div>
          <div>
            <Label htmlFor="review-text">Ваш отзыв *</Label>
            <Textarea id="review-text" rows={4} {...register("text")} className="mt-1" />
            {errors.text && <p className="text-destructive text-xs mt-1">{errors.text.message}</p>}
          </div>
          <Button type="submit" variant="hero" className="w-full">Отправить</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
