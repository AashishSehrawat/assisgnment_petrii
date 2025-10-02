import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../components/ui/form";
import { Input } from "../components/ui/input";
import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";

const formSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters."),
    author: z.string().min(3, "Description must be at least 3 characters."),
    tags: z.string().min(1, "Tags must be at least 1 character."),
    experimentType: z.string().min(1, "Experiment type must be at least 1 character."),
    fileUrl: z
        .any()
        .refine((files) => files?.length > 0, "File is required."),
})

const CreateDataset = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const navigate = useNavigate();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: "",
            author: "",
            tags: "",
            experimentType: "",
            fileUrl: null,
        },
    })

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        setIsLoading(true)
        try {
            const formData = new FormData();
            formData.append("title", values.title);
            formData.append("author", values.author);
            formData.append("tags", values.tags);
            formData.append("experimentType", values.experimentType);
            formData.append("file", values.fileUrl[0]);
            const response = await axios.post("http://localhost:3000/api/user/dataset", formData, {
                withCredentials: true
            })
            if (!response.data.success) {
                toast.error("Failed to create dataset")
            } else {
                navigate("/dashboard")
            }
        } catch (error) {
            console.log(error)
            toast.error("Failed to create dataset")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-subtle py-8">
            <div className="container mx-auto px-4 max-w-3xl">
                <Button
                    variant="ghost"
                    onClick={() => navigate(-1)}
                    className="mb-6 gap-2"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Dashboard
                </Button>

                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                            Create New Dataset
                        </CardTitle>
                        <CardDescription>
                            Fill in the details for your research dataset
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField
                                    control={form.control}
                                    name="title"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Title</FormLabel>
                                            <FormControl>
                                                <Input type='text' placeholder="Enter your title" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="author"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Author</FormLabel>
                                            <FormControl>
                                                <Input type='text' placeholder="Enter your author" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="tags"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Tags</FormLabel>
                                            <FormControl>
                                                <Input type='text' placeholder="Enter your tags" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="experimentType"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Experiment Type</FormLabel>
                                            <FormControl>
                                                <Input type='text' placeholder="Enter your experiment type" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="fileUrl"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>File</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="file"
                                                    onChange={(e) => field.onChange(e.target.files)}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button type="submit" disabled={isLoading} className='w-full cursor-pointer transtition-all hover:bg-white hover:text-black border-1 py-1 px-10 text-[1.01rem]'>
                                    {isLoading ? "Creating..." : "Create Dataset"}
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default CreateDataset;