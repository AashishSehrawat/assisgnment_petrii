import { zodResolver } from "@hookform/resolvers/zod"
import { Database } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { IoEye, IoEyeOff } from "react-icons/io5"
import { Link, useNavigate } from 'react-router-dom'
import { toast } from "sonner"
import { z } from "zod"
import { Button } from '../components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../components/ui/form'
import { Input } from '../components/ui/input'
import { useAuth } from '../context/AuthContext'

const formSchema = z.object({
    name: z.string().min(3, "Name must be at least 3 characters."),
    email: z.email({ message: "Please enter a valid email address." }),
    password: z.string().min(6, "Password must be at least 6 characters."),
    role: z.enum(["researcher", "admin"])
})


const Register = () => {
    const [show, setShow] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const navigate = useNavigate();
    const { register } = useAuth()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            role: "researcher"
        }
    })

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        setIsLoading(true);
        try {
            await register(data)
            toast.success("Registeration Success")
            navigate('/dashboard')
        } catch (error) {
            console.log("Error in ", error)
            toast.error("Failed to register")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div>
            <div className="w-fit p-2 sticky top-0 z-50">
                <Link to="/" className="flex items-center gap-2">
                    <Database className="h-8 w-8 text-blue-900" />
                    <span className="text-xl font-semibold text-foreground">ResearchData</span>
                </Link>
            </div>
            <div className="flex flex-col justify-center items-center h-[90vh]">
                <h2 className="text-2xl font-bold mb-6">Register</h2>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 shadow-lg p-8 py-6 rounded-lg w-[380px]">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter your name" {...field} />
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
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter your email" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <div className='relative'>
                                        <FormControl>
                                            <Input type={show ? 'text' : 'password'} placeholder="Enter your password" {...field} />
                                        </FormControl>
                                        <Button type="button" variant="ghost" onClick={() => setShow(!show)} className="w-9 h-9 absolute top-1/2 right-0 transform -translate-y-1/2 cursor-pointer">
                                            {show ? <IoEye /> : <IoEyeOff />}
                                        </Button>
                                    </div>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Button type="submit" disabled={isLoading} className='w-full cursor-pointer transtition-all hover:bg-white hover:text-black border-1 py-1 px-10 text-[1.01rem]'>{isLoading ? "Registering..." : "Register"}</Button>
                        <p className="text-center mt-4">
                            Already have an account? <Link to="/login" className="text-primary font-bold">Login</Link>
                        </p>
                    </form>
                </Form>
            </div>
        </div>
    )
}

export default Register