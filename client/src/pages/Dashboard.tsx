import axios from "axios";
import { Database, Plus, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DatasetCard } from "../components/DatasetCard";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

const Dashboard = () => {
  const [datasets, setDatasets] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const fetchDatasets = async () => {
    try {
      setIsLoading(true)
      const response = await axios.get("http://localhost:3000/api/user/dataset", {
        withCredentials: true
      })
      const data = response.data.data
      console.log("data", data)
      setDatasets(data)
    } catch (error) {
      console.error("Error fetching datasets:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchDatasets()
  }, [])


  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300); 
    
    return () => clearTimeout(handler);
  }, [searchQuery]);
  
  const filteredDatasets = datasets.filter((dataset: any) => {
    const query = debouncedQuery.toLowerCase();
  
    const titleMatch = dataset.title?.toLowerCase().includes(query);
    const authorMatch = dataset.author?.toLowerCase().includes(query);
    const tagsMatch = Array.isArray(dataset.tags)
      ? dataset.tags.some((tag: any) => tag.toLowerCase().includes(query))
      : false;
  
    return titleMatch || authorMatch || tagsMatch;
  });
  

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <Link to="/" className="flex items-center gap-2">
                <Database className="h-8 w-8 text-blue-900" />
                <span className="text-xl font-semibold text-foreground">ResearchData</span>
              </Link>
              <p className="text-muted-foreground mt-2">
                Manage and explore your experimental datasets
              </p>
            </div>
            <Link to="/create-dataset">
              <Button size="lg" className="gap-2 shadow-md hover:shadow-lg transition-all">
                <Plus className="w-5 h-5" />
                Create Dataset
              </Button>
            </Link>
          </div>

          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              type="text"
              placeholder="Search datasets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 shadow-sm"
            />
          </div>
        </header>

        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            {filteredDatasets.length} dataset{filteredDatasets.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {filteredDatasets.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDatasets.map((dataset: any) => (
              <DatasetCard key={dataset._id} dataset={dataset} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-card rounded-lg p-8 max-w-md mx-auto shadow-md">
              <h3 className="text-xl font-semibold mb-2">No datasets found</h3>
              <p className="text-muted-foreground mb-4">
                {searchQuery
                  ? "Try adjusting your search query"
                  : "Create your first dataset to get started"}
              </p>
              {!searchQuery && (
                <Link to="/create-dataset">
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Dataset
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;