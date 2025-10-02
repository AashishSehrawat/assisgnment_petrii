import { Link } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Calendar, FileText, Tag, User } from "lucide-react";


export const DatasetCard = ({ dataset }: any) => {
  return (
    <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardHeader>
        <CardTitle className="text-xl font-semibold line-clamp-2">
          {dataset.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <User className="w-4 h-4" />
          <span className="text-sm">{dataset.author}</span>
        </div>

        <div className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span className="text-sm">
            {new Date(dataset.dateOfExperiment).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-muted-foreground" />
          <Badge variant="outline" className="text-xs">
            {dataset.experimentType}
          </Badge>
        </div>

        <div className="flex items-start gap-2">
          <Tag className="w-4 h-4 text-muted-foreground mt-1" />
          <div className="flex flex-wrap gap-1">
            {dataset.tags}
          </div>
        </div>


        <div className="pt-2 border-t border-border">
          <Link
            to={dataset.fileUrl}
            className="text-sm text-primary hover:text-primary-hover font-medium transition-colors"
          >
            View Dataset →
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};