import { Card, CardContent } from "@/components/ui/card";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const RegisterPage = () => {
  const formSchema = z
    .object({
      username: z
        .string()
        .min(3, { message: "El username debe tener mas de 3 caracteres" })
        .max(20),
      password: z
        .string()
        .min(6, { message: "La contraseña debe tener minimo 6 caracteres" }),
      confirmed_password: z.string().min(6),
    })
    .refine((data) => data.password === data.confirmed_password, {
      message: "password and confirmed_password deberia ser salvado",
    });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
      confirmed_password: "",
    },
  });

  const handleForm = (values: z.infer<typeof formSchema>) => {
    console.log(values);
  };

  return (
    <>
      <div className="h-screen w-screen flex justify-center items-center">
        <Card className="pt-5 w-[400px]">
          <CardContent>
            <h2 className="text-center font-semibold text-xl mb-3">
              Registrate aqui
            </h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleForm)}>
                <div className="mb-3">
                  <FormField
                    control={form.control}
                    name="username"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Username</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter your name"
                            {...field}
                          ></Input>
                        </FormControl>

                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="mb-3">
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter your password"
                            {...field}
                          ></Input>
                        </FormControl>

                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="mb-3">
                  <FormField
                    control={form.control}
                    name="confirmed_password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Confirmed Password</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter your password again"
                            {...field}
                          ></Input>
                        </FormControl>

                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="mt-4">
                  <Button type="submit" className="w-full">
                    Register
                  </Button>
                </div>
                <div className="flex justify-center">
                  <p>
                    Ya tienes cuenta?
                    <Link to="/auth/login" className="underline text-blue-500">
                      Login now
                    </Link>
                  </p>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </>
  );
};
