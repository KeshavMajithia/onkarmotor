import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCarStore } from "@/hooks/useCarStore";
import { Car, MessageSquare, Eye, TrendingUp, ArrowRight, Loader2 } from "lucide-react";
import { api } from "@/services/api";

const AdminDashboard = () => {
  const { cars, isLoading: carsLoading } = useCarStore();

  const { data: quotes = [], isLoading: quotesLoading } = useQuery({
    queryKey: ["inquiries"],
    queryFn: api.getInquiries,
  });

  const isLoading = carsLoading || quotesLoading;
  const newQuotes = quotes.filter((q) => q.status === "new");

  const stats = [
    {
      icon: Car,
      label: "Total Cars",
      value: cars.length,
      description: "All listings",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      icon: MessageSquare,
      label: "Quote Requests",
      value: quotes.length,
      description: `${newQuotes.length} new`,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: Eye,
      label: "Featured Cars",
      value: cars.filter((c) => c.featured).length,
      description: "Highlighted",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      icon: TrendingUp,
      label: "Active Cars",
      value: cars.filter((c) => c.active).length,
      description: "Available",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
  ];

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold md:text-3xl">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to Onkar Motor admin panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="mt-1 font-display text-3xl font-bold">{stat.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{stat.description}</p>
                </div>
                <div className={`rounded-full p-3 ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Quotes */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-display text-lg">Recent Quote Requests</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/admin/quotes">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {quotes.length > 0 ? (
              <div className="space-y-3">
                {quotes.slice(0, 5).map((quote) => (
                  <div
                    key={quote.id}
                    className="flex items-center justify-between rounded-lg border border-border p-3"
                  >
                    <div>
                      <p className="font-medium">{quote.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {quote.carName || "General inquiry"}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${quote.status === "new"
                          ? "bg-primary/10 text-primary"
                          : quote.status === "contacted"
                            ? "bg-blue-500/10 text-blue-500"
                            : "bg-green-500/10 text-green-500"
                        }`}
                    >
                      {quote.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-8 text-center text-muted-foreground">
                No quote requests yet
              </p>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button asChild className="w-full justify-start" variant="outline">
              <Link to="/admin/cars">
                <Car className="mr-2 h-4 w-4" />
                Manage Car Listings
              </Link>
            </Button>
            <Button asChild className="w-full justify-start" variant="outline">
              <Link to="/admin/quotes">
                <MessageSquare className="mr-2 h-4 w-4" />
                View Quote Requests
                {newQuotes.length > 0 && (
                  <span className="ml-auto rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                    {newQuotes.length}
                  </span>
                )}
              </Link>
            </Button>
            <Button asChild className="w-full justify-start" variant="outline">
              <Link to="/" target="_blank">
                <Eye className="mr-2 h-4 w-4" />
                View Website
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
