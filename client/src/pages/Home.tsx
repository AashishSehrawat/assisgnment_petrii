import Header from "../components/Header";
import { ArrowRight, Shield, Zap, Users } from "lucide-react";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";

const Home = () => {
    const navigate = useNavigate();
    return (
        <div>
            <Header />

            <section className="py-20 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center space-y-8">
                        <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                            Manage Your Research Data
                            <span className="text-primary block mt-2">With Confidence</span>
                        </h1>

                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Secure, organize, and collaborate on your research data with our comprehensive platform designed for academic excellence.
                        </p>

                        <div className="flex items-center justify-center gap-4 pt-4">
                            <Button size="lg" className="gap-2 transition-all bg-blue-900 text-white" onClick={() => navigate("/login")}>
                                Get Started <ArrowRight className="h-4 w-4" />
                            </Button>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8 pt-16">
                            <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-muted/50">
                                <Shield className="h-10 w-10 text-blue-900" />
                                <h3 className="font-semibold text-lg">Secure Storage</h3>
                                <p className="text-sm text-muted-foreground text-center">
                                    Enterprise-grade security for your valuable research data
                                </p>
                            </div>

                            <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-muted/50">
                                <Zap className="h-10 w-10 text-blue-900" />
                                <h3 className="font-semibold text-lg">Fast Access</h3>
                                <p className="text-sm text-muted-foreground text-center">
                                    Quick retrieval and analysis of your datasets
                                </p>
                            </div>

                            <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-muted/50">
                                <Users className="h-10 w-10 text-blue-900" />
                                <h3 className="font-semibold text-lg">Team Collaboration</h3>
                                <p className="text-sm text-muted-foreground text-center">
                                    Seamlessly work together with your research team
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home