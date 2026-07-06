import { useState, useCallback, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { User, Calendar, MapPin, Globe, Sparkles, Search } from "lucide-react";
import { LANGUAGES } from "@/lib/languages";

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function LoginModal({ open, onClose, onSuccess }: LoginModalProps) {
  const [step, setStep] = useState<"register" | "success">("register");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [language, setLanguage] = useState("en");
  const [langSearch, setLangSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filteredLangs = useMemo(() => {
    if (!langSearch.trim()) return LANGUAGES;
    const q = langSearch.toLowerCase();
    return LANGUAGES.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.nativeName.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q)
    );
  }, [langSearch]);

  const handleSubmit = useCallback(async () => {
    setError(null);
    if (name.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!dateOfBirth) {
      setError("Please enter your date of birth.");
      return;
    }
    if (!city.trim()) {
      setError("Please enter your city.");
      return;
    }
    if (!country.trim()) {
      setError("Please enter your country.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/local-auth/register", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          dateOfBirth,
          city: city.trim(),
          country: country.trim(),
          language,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setLoading(false);
        return;
      }

      setStep("success");
      setTimeout(() => onSuccess(), 1200);
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }, [name, dateOfBirth, city, country, language, onSuccess]);

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader className="text-center">
          <div className="mx-auto w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mb-3">
            <Sparkles size={24} className="text-accent" />
          </div>
          <DialogTitle className="font-serif text-xl text-primary">
            {step === "register" ? "Welcome to NatyaVerse" : "Success!"}
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            {step === "register"
              ? "Enter your details to begin your Kathakali journey."
              : "Your account is ready. Entering the world of NatyaVerse..."}
          </DialogDescription>
        </DialogHeader>

        {step === "register" && (
          <div className="space-y-4 pt-2">
            {/* Full Name */}
            <div className="space-y-1.5">
              <Label htmlFor="login-name" className="text-sm font-medium">
                Full Name *
              </Label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="login-name"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-9"
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                  autoFocus
                />
              </div>
            </div>

            {/* Date of Birth */}
            <div className="space-y-1.5">
              <Label htmlFor="login-dob" className="text-sm font-medium">
                Date of Birth *
              </Label>
              <div className="relative">
                <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="login-dob"
                  type="date"
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  className="pl-9"
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Format: DD/MM/YYYY or use the calendar icon
              </p>
            </div>

            {/* City */}
            <div className="space-y-1.5">
              <Label htmlFor="login-city" className="text-sm font-medium">
                City / Place *
              </Label>
              <div className="relative">
                <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="login-city"
                  placeholder="Your city or town"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="pl-9"
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                />
              </div>
            </div>

            {/* Country */}
            <div className="space-y-1.5">
              <Label htmlFor="login-country" className="text-sm font-medium">
                Country *
              </Label>
              <div className="relative">
                <Globe size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="login-country"
                  placeholder="Your country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="pl-9"
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                />
              </div>
            </div>

            {/* Language Selection */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium">
                Preferred Language *
              </Label>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a language" />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
                  <div className="px-2 py-1.5">
                    <div className="relative">
                      <Search size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input
                        type="text"
                        placeholder="Search languages..."
                        value={langSearch}
                        onChange={(e) => setLangSearch(e.target.value)}
                        className="w-full pl-7 pr-2 py-1 text-sm rounded border border-input bg-transparent placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  </div>
                  {filteredLangs.map((l) => (
                    <SelectItem key={l.code} value={l.code}>
                      <span className="mr-2">{l.flag}</span>
                      <span>{l.nativeName}</span>
                      <span className="text-muted-foreground ml-1 text-xs">({l.name})</span>
                    </SelectItem>
                  ))}
                  {filteredLangs.length === 0 && (
                    <div className="px-2 py-2 text-sm text-muted-foreground">
                      No languages found
                    </div>
                  )}
                </SelectContent>
              </Select>
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 rounded-md px-3 py-2">
                {error}
              </p>
            )}

            <Button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full"
            >
              {loading ? "Creating your account..." : "Start Learning"}
            </Button>

            <p className="text-xs text-center text-muted-foreground leading-relaxed">
              No password needed. Your name and date of birth securely identify you.
              <br />
              Returning? Just enter the same details again.
            </p>
          </div>
        )}

        {step === "success" && (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
              <Sparkles size={28} className="text-green-600" />
            </div>
            <p className="text-lg font-serif font-bold text-primary">
              Welcome to NatyaVerse!
            </p>
            <p className="text-sm text-muted-foreground">
              Your personal AI Kathakali Guru is ready.
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
