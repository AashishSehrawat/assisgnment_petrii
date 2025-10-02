import { zodResolver } from '@hookform/resolvers/zod'
import { Database } from "lucide-react"
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { IoEye, IoEyeOff } from "react-icons/io5"
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { Button } from '../components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../components/ui/form"
import { Input } from '../components/ui/input'
import { useAuth } from '../context/AuthContext'
import { toast } from "sonner"

const formSchema = z.object({
    email: z.email({ message: "Please enter a valid email address." }),
    password: z.string().min(6, "Password must be at least 6 characters."),
})

function Login() {
    const [show, setShow] = useState<boolean>(false)
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const navigate = useNavigate()
    const { user, login } = useAuth()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
        }
    })

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        setIsLoading(true)
        try {
            const loggedUser: any = await login(data.email, data.password)
            if (loggedUser) {
                toast.success("Login Success")
                navigate(loggedUser.role === "admin" ? "/admin" : "/dashboard")
            }
        } catch (error: any) {
            toast.error(error?.response?.data?.message || "Failed to login")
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
            <div className="flex justify-center flex-col items-center h-[90vh]">
                <h2 className="text-2xl font-bold mb-6">Login</h2>
                <div className="flex flex-col gap-6 shadow-lg p-10 rounded-lg w-[350px]">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input type='text' placeholder="Enter your email" {...field} />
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
                            <Button type="submit" disabled={isLoading} className='w-full cursor-pointer transtition-all hover:bg-white hover:text-black border-1 py-1 px-10 text-[1.01rem]'>
                                {isLoading ? "Logging in..." : "Login"}
                            </Button>
                            <p className="text-center mt-4">
                                Don't have an account? <Link to="/register" className="text-primary font-bold">Register</Link>
                            </p>
                        </form>
                    </Form>
                </div>
            </div>
        </div>
    )
}

export default Login