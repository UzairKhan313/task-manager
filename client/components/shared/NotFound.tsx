import React from "react";
import { Card, CardContent } from "../ui/card";
import { AlertCircle } from "lucide-react";

const NotFound = ({ title, desc }: { title: string; desc?: string }) => {
  return (
    <Card>
      <CardContent className="py-16 text-center">
        <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        {desc && <p className="text-muted-foreground">{desc}</p>}
      </CardContent>
    </Card>
  );
};

export default NotFound;
