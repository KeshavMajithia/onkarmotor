import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { QuoteRequest } from "@/types/car";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Search, Phone, Mail, Car, Calendar, Trash2, Eye, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { api } from "@/services/api";

const AdminQuotes = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedQuote, setSelectedQuote] = useState<QuoteRequest | null>(null);

  const { data: quotes = [], isLoading } = useQuery({
    queryKey: ["inquiries"],
    queryFn: api.getInquiries,
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: QuoteRequest["status"] }) =>
      api.updateInquiryStatus(id, status),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["inquiries"] });
      toast({ title: `Quote marked as ${variables.status}` });
      if (selectedQuote && selectedQuote.id === variables.id) {
        setSelectedQuote({ ...selectedQuote, status: variables.status });
      }
    },
    onError: (error: any) => {
      toast({
        title: "Error updating status",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const deleteQuoteMutation = useMutation({
    mutationFn: api.deleteInquiry,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inquiries"] });
      toast({ title: "Quote deleted successfully" });
      setSelectedQuote(null);
    },
    onError: (error: any) => {
      toast({
        title: "Error deleting quote",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const filteredQuotes = quotes.filter((quote) => {
    const matchesSearch =
      quote.name.toLowerCase().includes(search.toLowerCase()) ||
      quote.phone.includes(search) ||
      (quote.carName?.toLowerCase().includes(search.toLowerCase()) ?? false);
    const matchesStatus = statusFilter === "all" || quote.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const updateQuoteStatus = (quoteId: string, status: QuoteRequest["status"]) => {
    updateStatusMutation.mutate({ id: quoteId, status });
  };

  const deleteQuote = (quoteId: string) => {
    if (confirm("Are you sure you want to delete this quote request?")) {
      deleteQuoteMutation.mutate(quoteId);
    }
  };

  const getStatusBadge = (status: QuoteRequest["status"]) => {
    switch (status) {
      case "new":
        return <Badge className="bg-primary">New</Badge>;
      case "contacted":
        return <Badge variant="secondary" className="bg-blue-500/10 text-blue-500">Contacted</Badge>;
      case "resolved":
        return <Badge variant="secondary" className="bg-green-500/10 text-green-500">Resolved</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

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
        <h1 className="font-display text-2xl font-bold md:text-3xl">Quote Requests</h1>
        <p className="text-muted-foreground">Manage customer inquiries and quote requests</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name, phone, or car..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="new">New</SelectItem>
            <SelectItem value="contacted">Contacted</SelectItem>
            <SelectItem value="resolved">Resolved</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats */}
      <div className="flex gap-4 text-sm">
        <span>
          Total: <strong>{quotes.length}</strong>
        </span>
        <span>
          New:{" "}
          <strong className="text-primary">
            {quotes.filter((q) => q.status === "new").length}
          </strong>
        </span>
        <span>
          Pending:{" "}
          <strong className="text-blue-500">
            {quotes.filter((q) => q.status === "contacted").length}
          </strong>
        </span>
      </div>

      {/* Quotes Table */}
      {filteredQuotes.length > 0 ? (
        <div className="rounded-lg border border-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead className="hidden md:table-cell">Car Interest</TableHead>
                <TableHead className="hidden lg:table-cell">Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredQuotes.map((quote) => (
                <TableRow key={quote.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{quote.name}</p>
                      <p className="text-sm text-muted-foreground">{quote.phone}</p>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {quote.carName || (
                      <span className="text-muted-foreground">General inquiry</span>
                    )}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    {format(new Date(quote.createdAt), "MMM d, yyyy")}
                  </TableCell>
                  <TableCell>{getStatusBadge(quote.status)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedQuote(quote)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteQuote(quote.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div className="rounded-lg border border-border py-16 text-center">
          <p className="text-muted-foreground">No quote requests found</p>
        </div>
      )}

      {/* Quote Detail Dialog */}
      <Dialog open={!!selectedQuote} onOpenChange={() => setSelectedQuote(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">Quote Request Details</DialogTitle>
            <DialogDescription>View and manage this quote request</DialogDescription>
          </DialogHeader>

          {selectedQuote && (
            <div className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-muted p-2">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-medium">{selectedQuote.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-muted p-2">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <a href={`tel:${selectedQuote.phone}`} className="font-medium text-primary">
                      {selectedQuote.phone}
                    </a>
                  </div>
                </div>

                {selectedQuote.email && (
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-muted p-2">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <a href={`mailto:${selectedQuote.email}`} className="font-medium text-primary">
                        {selectedQuote.email}
                      </a>
                    </div>
                  </div>
                )}

                {selectedQuote.carName && (
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-muted p-2">
                      <Car className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Interested In</p>
                      <p className="font-medium">{selectedQuote.carName}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-muted p-2">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Received</p>
                    <p className="font-medium">
                      {format(new Date(selectedQuote.createdAt), "MMM d, yyyy 'at' h:mm a")}
                    </p>
                  </div>
                </div>

                {selectedQuote.message && (
                  <div className="rounded-lg bg-muted p-3">
                    <p className="text-sm text-muted-foreground">Message</p>
                    <p className="mt-1">{selectedQuote.message}</p>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium">Update Status</p>
                <div className="flex gap-2">
                  <Button
                    variant={selectedQuote.status === "new" ? "default" : "outline"}
                    size="sm"
                    onClick={() => updateQuoteStatus(selectedQuote.id, "new")}
                  >
                    New
                  </Button>
                  <Button
                    variant={selectedQuote.status === "contacted" ? "default" : "outline"}
                    size="sm"
                    onClick={() => updateQuoteStatus(selectedQuote.id, "contacted")}
                  >
                    Contacted
                  </Button>
                  <Button
                    variant={selectedQuote.status === "resolved" ? "default" : "outline"}
                    size="sm"
                    onClick={() => updateQuoteStatus(selectedQuote.id, "resolved")}
                  >
                    Resolved
                  </Button>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button asChild className="flex-1">
                  <a href={`tel:${selectedQuote.phone}`}>
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now
                  </a>
                </Button>
                <Button variant="outline" asChild className="flex-1">
                  <a
                    href={`https://wa.me/${selectedQuote.phone.replace(/\D/g, "")}?text=Hi ${selectedQuote.name}, regarding your inquiry on Onkar Motor...`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminQuotes;
