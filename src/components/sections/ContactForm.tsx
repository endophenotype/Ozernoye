import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().min(2, "Введите имя"),
  phone: z.string().min(10, "Введите телефон"),
  email: z.string().email("Введите корректный email"),
  message: z.string().min(5, "Введите сообщение"),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (data: FormData) => {
    console.log(data);
    toast.success("Сообщение отправлено! Мы свяжемся с вами в ближайшее время.");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Имя</label>
          <input
            {...register("name")}
            className="w-full bg-card border border-input rounded-md px-4 py-3 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
            placeholder="Ваше имя"
          />
          {errors.name && <p className="text-destructive text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Телефон</label>
          <input
            {...register("phone")}
            className="w-full bg-card border border-input rounded-md px-4 py-3 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
            placeholder="+7 (___) ___-__-__"
          />
          {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone.message}</p>}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">Email</label>
        <input
          {...register("email")}
          className="w-full bg-card border border-input rounded-md px-4 py-3 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
          placeholder="email@example.com"
        />
        {errors.email && <p className="text-destructive text-xs mt-1">{errors.email.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">Сообщение</label>
        <textarea
          {...register("message")}
          rows={5}
          className="w-full bg-card border border-input rounded-md px-4 py-3 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all resize-none"
          placeholder="Расскажите о ваших пожеланиях..."
        />
        {errors.message && <p className="text-destructive text-xs mt-1">{errors.message.message}</p>}
      </div>
      <Button variant="hero" size="lg" type="submit" className="w-full md:w-auto">
        Отправить сообщение
      </Button>
    </form>
  );
}
