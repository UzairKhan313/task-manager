import React from "react";
import { Card, CardContent } from "../ui/card";

const Loader = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-8 w-48 bg-muted rounded animate-pulse"></div>
          <div className="h-4 w-32 bg-muted rounded animate-pulse"></div>
        </div>
        <div className="flex gap-2">
          <div className="h-10 w-24 bg-muted rounded animate-pulse"></div>
          <div className="h-10 w-10 bg-muted rounded animate-pulse"></div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="animate-pulse">
          <CardContent className="h-64 p-6"></CardContent>
        </Card>
        <Card className="animate-pulse">
          <CardContent className="h-64 p-6"></CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Loader;
