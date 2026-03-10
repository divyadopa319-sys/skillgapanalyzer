import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings, Key } from "lucide-react";
import { toast } from "sonner";

interface SettingsModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onKeySaved: (key: string) => void;
}

export function SettingsModal({ open, onOpenChange, onKeySaved }: SettingsModalProps) {
    const [apiKey, setApiKey] = useState("");

    useEffect(() => {
        // Load existing key from local storage when modal opens
        if (open) {
            const savedKey = localStorage.getItem("GEMINI_API_KEY") || "";
            setApiKey(savedKey);
        }
    }, [open]);

    const handleSave = () => {
        if (!apiKey.trim()) {
            toast.error("Please enter a valid API key.");
            return;
        }

        localStorage.setItem("GEMINI_API_KEY", apiKey.trim());
        onKeySaved(apiKey.trim());
        toast.success("API key saved securely in your browser!");
        onOpenChange(false);
    };

    const handleClear = () => {
        localStorage.removeItem("GEMINI_API_KEY");
        setApiKey("");
        onKeySaved("");
        toast.success("API key removed.");
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Settings className="w-5 h-5" /> Settings
                    </DialogTitle>
                    <DialogDescription>
                        Configure your application settings here. Your data is stored locally in your browser.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="apiKey" className="flex items-center gap-2">
                            <Key className="w-4 h-4 text-muted-foreground" />
                            Gemini API Key
                        </Label>
                        <Input
                            id="apiKey"
                            type="password"
                            placeholder="AIzaSy..."
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            className="font-mono bg-background"
                        />
                        <p className="text-xs text-muted-foreground">
                            Required to perform skill gap analysis. Get one from Google AI Studio.
                        </p>
                    </div>
                </div>
                <DialogFooter className="flex justify-between items-center sm:justify-between">
                    <Button variant="ghost" onClick={handleClear} className="text-destructive hover:text-destructive hover:bg-destructive/10">
                        Clear Key
                    </Button>
                    <Button onClick={handleSave} className="bg-primary text-primary-foreground hover:bg-primary/90">
                        Save changes
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
