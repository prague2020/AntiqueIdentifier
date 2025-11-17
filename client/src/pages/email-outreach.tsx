import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient, apiRequest } from '@/lib/queryClient';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { AppHeader } from '@/components/app-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Mail, Send, Trash2, Eye, Plus, X, CheckCircle2, 
  AlertCircle, Clock, Loader2, FileText, TrendingUp 
} from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { EmailCampaign, EmailLog } from '@shared/schema';

export default function EmailOutreachPage() {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<EmailCampaign | null>(null);
  const [showLogsDialog, setShowLogsDialog] = useState(false);
  
  // Form state
  const [campaignName, setCampaignName] = useState('');
  const [subject, setSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [recipientInput, setRecipientInput] = useState('');
  const [recipients, setRecipients] = useState<string[]>([]);

  const { data: campaigns = [], isLoading } = useQuery<EmailCampaign[]>({
    queryKey: ['/api/email-campaigns'],
    enabled: isAuthenticated,
  });

  const { data: logs = [] } = useQuery<EmailLog[]>({
    queryKey: ['/api/email-campaigns', selectedCampaign?.id, 'logs'],
    enabled: !!selectedCampaign,
  });

  const createCampaignMutation = useMutation({
    mutationFn: async (data: { campaignName: string; subject: string; emailBody: string; recipients: string[] }) => {
      return apiRequest('POST', '/api/email-campaigns', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/email-campaigns'] });
      toast({ title: 'Campaign Created', description: 'Your email campaign has been saved as a draft.' });
      resetForm();
      setShowCreateDialog(false);
    },
    onError: (error: Error) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });

  const sendCampaignMutation = useMutation({
    mutationFn: async (campaignId: number) => {
      return apiRequest('POST', `/api/email-campaigns/${campaignId}/send`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/email-campaigns'] });
      toast({ 
        title: 'Campaign Started', 
        description: 'Emails are being sent. Check back soon for results.' 
      });
    },
    onError: (error: Error) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });

  const deleteCampaignMutation = useMutation({
    mutationFn: async (campaignId: number) => {
      return apiRequest('DELETE', `/api/email-campaigns/${campaignId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/email-campaigns'] });
      toast({ title: 'Campaign Deleted', description: 'Campaign removed successfully.' });
    },
    onError: (error: Error) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });

  const resetForm = () => {
    setCampaignName('');
    setSubject('');
    setEmailBody('');
    setRecipientInput('');
    setRecipients([]);
  };

  const handleAddRecipient = () => {
    const emails = recipientInput
      .split(/[,;\s]+/)
      .map(e => e.trim())
      .filter(e => e && e.includes('@'));
    
    if (emails.length > 0) {
      setRecipients([...new Set([...recipients, ...emails])]);
      setRecipientInput('');
    }
  };

  const handleRemoveRecipient = (email: string) => {
    setRecipients(recipients.filter(r => r !== email));
  };

  const handleCreateCampaign = () => {
    if (!campaignName || !subject || !emailBody || recipients.length === 0) {
      toast({ 
        title: 'Missing Information', 
        description: 'Please fill in all fields and add at least one recipient.',
        variant: 'destructive' 
      });
      return;
    }

    createCampaignMutation.mutate({ campaignName, subject, emailBody, recipients });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'draft':
        return <Badge variant="secondary"><FileText className="h-3 w-3 mr-1" />Draft</Badge>;
      case 'sending':
        return <Badge className="bg-blue-500 hover:bg-blue-600"><Clock className="h-3 w-3 mr-1" />Sending</Badge>;
      case 'completed':
        return <Badge className="bg-green-500 hover:bg-green-600"><CheckCircle2 className="h-3 w-3 mr-1" />Completed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getSuccessRate = (campaign: EmailCampaign) => {
    const total = campaign.recipients.length;
    const sent = campaign.sentCount || 0;
    if (total === 0) return 0;
    return Math.round((sent / total) * 100);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader />
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <Card className="p-12">
            <Mail className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-2xl font-bold mb-2">Authentication Required</h2>
            <p className="text-muted-foreground mb-4">Please log in to access email outreach tools.</p>
            <Button onClick={() => window.location.href = '/auth'}>Log In</Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Mail className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-3xl font-bold text-foreground">Email Outreach</h1>
              <p className="text-muted-foreground">Connect with artists about marketplace opportunities</p>
            </div>
          </div>
          <Button onClick={() => setShowCreateDialog(true)} data-testid="button-create-campaign">
            <Plus className="h-4 w-4 mr-2" />
            New Campaign
          </Button>
        </div>

        {/* Campaigns List */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : campaigns.length === 0 ? (
          <Card className="p-12 text-center">
            <Mail className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No Campaigns Yet</h3>
            <p className="text-muted-foreground mb-4">Create your first email campaign to reach out to artists</p>
            <Button onClick={() => setShowCreateDialog(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Campaign
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {campaigns.map((campaign) => (
              <Card key={campaign.id} className="hover-elevate">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle>{campaign.campaignName}</CardTitle>
                        {getStatusBadge(campaign.status)}
                      </div>
                      <CardDescription className="text-sm">
                        <strong>Subject:</strong> {campaign.subject}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedCampaign(campaign);
                          setShowLogsDialog(true);
                        }}
                        data-testid={`button-view-logs-${campaign.id}`}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View Logs
                      </Button>
                      {campaign.status === 'draft' && (
                        <Button
                          size="sm"
                          onClick={() => sendCampaignMutation.mutate(campaign.id)}
                          disabled={sendCampaignMutation.isPending}
                          data-testid={`button-send-${campaign.id}`}
                        >
                          <Send className="h-4 w-4 mr-1" />
                          Send Now
                        </Button>
                      )}
                      {campaign.status !== 'sending' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteCampaignMutation.mutate(campaign.id)}
                          data-testid={`button-delete-${campaign.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Recipients</p>
                      <p className="text-lg font-bold">{campaign.recipients.length}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Sent</p>
                      <p className="text-lg font-bold text-green-600">{campaign.sentCount || 0}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Failed</p>
                      <p className="text-lg font-bold text-red-600">{campaign.failedCount || 0}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Success Rate</p>
                      <p className="text-lg font-bold flex items-center gap-1">
                        <TrendingUp className="h-4 w-4" />
                        {getSuccessRate(campaign)}%
                      </p>
                    </div>
                  </div>
                  {campaign.status === 'completed' && campaign.completedAt && (
                    <p className="text-xs text-muted-foreground mt-4">
                      Completed: {new Date(campaign.completedAt).toLocaleString()}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Create Campaign Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create Email Campaign</DialogTitle>
            <DialogDescription>
              Compose an email to send to multiple artists about marketplace opportunities
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="campaignName">Campaign Name</Label>
              <Input
                id="campaignName"
                placeholder="Artist Outreach - January 2024"
                value={campaignName}
                onChange={(e) => setCampaignName(e.target.value)}
                data-testid="input-campaign-name"
              />
            </div>

            <div>
              <Label htmlFor="subject">Email Subject</Label>
              <Input
                id="subject"
                placeholder="Exciting Art Opportunities at Metti Art"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                data-testid="input-subject"
              />
            </div>

            <div>
              <Label htmlFor="emailBody">Email Body</Label>
              <Textarea
                id="emailBody"
                placeholder="Dear Artist,&#10;&#10;We're excited to invite you to showcase your work on Metti Art, our premium marketplace for fine art and antiques...&#10;&#10;Best regards,&#10;The Metti Art Team"
                value={emailBody}
                onChange={(e) => setEmailBody(e.target.value)}
                rows={10}
                data-testid="input-email-body"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Tip: Use HTML tags for formatting if needed
              </p>
            </div>

            <Separator />

            <div>
              <Label htmlFor="recipients">Add Recipients</Label>
              <div className="flex gap-2">
                <Input
                  id="recipients"
                  placeholder="artist@example.com, collector@example.com"
                  value={recipientInput}
                  onChange={(e) => setRecipientInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddRecipient();
                    }
                  }}
                  data-testid="input-recipients"
                />
                <Button onClick={handleAddRecipient} variant="outline" data-testid="button-add-recipient">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Enter email addresses separated by commas, semicolons, or spaces
              </p>
            </div>

            {recipients.length > 0 && (
              <div>
                <Label>Recipients ({recipients.length})</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {recipients.map((email, index) => (
                    <Badge key={index} variant="secondary" className="gap-1">
                      {email}
                      <button
                        onClick={() => handleRemoveRecipient(email)}
                        className="ml-1 hover:text-destructive"
                        data-testid={`button-remove-recipient-${index}`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-4">
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowCreateDialog(false);
                  resetForm();
                }}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleCreateCampaign}
                disabled={createCampaignMutation.isPending}
                data-testid="button-save-campaign"
              >
                {createCampaignMutation.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <FileText className="h-4 w-4 mr-2" />
                    Save as Draft
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Email Logs Dialog */}
      <Dialog open={showLogsDialog} onOpenChange={setShowLogsDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Email Logs - {selectedCampaign?.campaignName}</DialogTitle>
            <DialogDescription>
              Detailed sending status for each recipient
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2">
            {logs.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No logs available yet</p>
            ) : (
              logs.map((log) => (
                <Card key={log.id} className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold">{log.recipientEmail}</p>
                        {log.status === 'sent' ? (
                          <Badge className="bg-green-500 hover:bg-green-600">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            Sent
                          </Badge>
                        ) : log.status === 'failed' ? (
                          <Badge variant="destructive">
                            <AlertCircle className="h-3 w-3 mr-1" />
                            Failed
                          </Badge>
                        ) : (
                          <Badge variant="secondary">
                            <Clock className="h-3 w-3 mr-1" />
                            Pending
                          </Badge>
                        )}
                      </div>
                      {log.sentAt && (
                        <p className="text-xs text-muted-foreground">
                          Sent: {new Date(log.sentAt).toLocaleString()}
                        </p>
                      )}
                      {log.errorMessage && (
                        <p className="text-xs text-destructive mt-1">
                          Error: {log.errorMessage}
                        </p>
                      )}
                      {log.resendId && (
                        <p className="text-xs text-muted-foreground mt-1">
                          ID: {log.resendId}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
