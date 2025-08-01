import { Card, CardContent } from "@/components/ui/card";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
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
import "../style/login.css";
import { useForm } from "react-hook-form";

export const LoginPage = () => {
  const formSchema = z.object({
    username: z
      .string()
      .min(3, { message: "El username debe tener mas de 3 caracteres" })
      .max(20),
    password: z
      .string()
      .min(6, { message: "La contraseña debe tener minimo 6 caracteres" }),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const handleForm = (values: z.infer<typeof formSchema>) => {
    console.log(values);
  };
  return (
    <>
      <div className="h-screen w-screen flex justify-center items-center">
        <Card className="pt-5 w-[400px] m-2">
          <CardContent>
            <h2 className="text-center font-semibold text-xl mb-3">Logo</h2>
            <img src="" alt="" />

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

                <div className="mt-4">
                  <Button type="submit" className="w-full btn__login">
                    Login
                  </Button>
                </div>
                <div className="flex justify-center mt-4">
                  <p>
                    No tienes cuenta?
                    <Link
                      to="/auth/register"
                      className="underline text-blue-500"
                    >
                      Registrate ahora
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
