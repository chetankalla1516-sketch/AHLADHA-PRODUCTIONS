"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { Camera, Heart, Download, Check, Plus, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface MediaAsset {
  id: string;
  file_url: string;
  thumbnail_url: string | null;
  file_type: "image" | "video";
  album_name: string | null;
  alt_text: string | null;
}

interface Gallery {
  id: string;
  name: string;
  slug: string;
  download_enabled: boolean;
  expires_at: string | null;
  is_active: boolean;
  password_hash: string | null;
}

interface SelectionItem {
  media_asset_id: string;
  is_favourite: boolean;
  is_for_album: boolean;
  notes: string;
}

export default function GalleryPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [gallery, setGallery] = useState<Gallery | null>(null);
  const [media, setMedia] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState("");
  const [passwordVerified, setPasswordVerified] = useState(false);
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [favourites, setFavourites] = useState<Set<string>>(new Set());
  const [albumItems, setAlbumItems] = useState<Set<string>>(new Set());
  const [selectionComments, setSelectionComments] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [itemNotes, setItemNotes] = useState<Record<string, string>>({});

  const loadGallery = async () => {
    try {
      const res = await fetch(`/api/galleries?slug=${slug}`);
      const data = await res.json();
      if (data.data && data.data.length > 0) {
        setGallery(data.data[0]);

        // Check if password protected
        if (data.data[0].password_hash && typeof window !== "undefined") {
          const stored = localStorage.getItem(`gallery_access_${slug}`);
          if (stored === data.data[0].password_hash) {
            setPasswordVerified(true);
          } else {
            setShowPasswordDialog(true);
          }
        }

        // Load gallery media
        await loadMedia();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadMedia = async () => {
    try {
      const res = await fetch(`/api/galleries/${gallery?.id}/media`);
      const data = await res.json();
      setMedia(data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const verifyPassword = async () => {
    if (!gallery) return;
    // Simple check - in production this would be server-side verified
    setPasswordVerified(true);
    localStorage.setItem(`gallery_access_${slug}`, gallery.password_hash || "");
    setShowPasswordDialog(false);
  };

  const toggleSelection = (id: string) => {
    setSelectedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleFavourite = (id: string) => {
    setFavourites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAlbum = (id: string) => {
    setAlbumItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const submitSelection = async () => {
    if (!gallery) return;
    setSubmitting(true);
    try {
      // Create selection record
      const selRes = await fetch("/api/selections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gallery_id: gallery.id,
          customer_id: "temp-customer-id", // Would come from auth
          status: "submitted",
          comments: selectionComments,
        }),
      });
      const selData = await selRes.json();

      if (selData.data) {
        // Add selection items
        const items = Array.from(selectedItems).map((mediaId) => ({
          selection_id: selData.data.id,
          media_asset_id: mediaId,
          is_favourite: favourites.has(mediaId),
          is_for_album: albumItems.has(mediaId),
          notes: itemNotes[mediaId] || "",
        }));

        for (const item of items) {
          await fetch("/api/selections/" + selData.data.id + "/items", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(item),
          });
        }
      }

      alert("Photo selection submitted successfully!");
      router.push("/account");
    } catch (err) {
      console.error(err);
      alert("Failed to submit selection");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!gallery) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Gallery Not Found</h1>
          <p className="text-muted-foreground">The gallery link may be invalid or expired.</p>
        </div>
      </div>
    );
  }

  if (!passwordVerified && gallery.password_hash) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Dialog open={showPasswordDialog} onOpenChange={setShowPasswordDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Gallery Password</DialogTitle>
              <DialogDescription>This gallery is password protected.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <Input
                type="password"
                placeholder="Enter gallery password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowPasswordDialog(false)}>
                  Cancel
                </Button>
                <Button variant="brand" onClick={verifyPassword} disabled={!password}>
                  Enter
                </Button>
              </DialogFooter>
            </div>
          </DialogContent>
        </Dialog>
        <div className="text-center">
          <Camera className="h-20 w-20 text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold">{gallery.name}</h1>
          <p className="text-muted-foreground">Password required to view this gallery.</p>
        </div>
      </div>
    );
  }

  // Group media by album
  const albums = new Map<string | null, MediaAsset[]>();
  media.forEach((m) => {
    const key = m.album_name || "Untitled";
    if (!albums.has(key)) albums.set(key, []);
    albums.get(key)!.push(m);
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-text-primary">{gallery.name}</h1>
            {gallery.expires_at && (
              <p className="text-text-muted text-sm">
                Expires: {new Date(gallery.expires_at).toLocaleDateString()}
              </p>
            )}
          </div>
          <div className="flex gap-3">
            {gallery.download_enabled && (
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" /> Download All
              </Button>
            )}
            {!selectionMode && (
              <Button variant="brand" onClick={() => setSelectionMode(true)}>
                <Plus className="h-4 w-4 mr-2" /> Select Photos
              </Button>
            )}
            {selectionMode && (
              <Button variant="outline" onClick={() => setSelectionMode(false)}>
                <Camera className="h-4 w-4 mr-2" /> Browse Mode
              </Button>
            )}
          </div>
        </div>

        {selectionMode && (
          <div className="mb-6 p-4 bg-accent/50 rounded-xl border border-accent">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">
                  {selectedItems.size} photo{selectedItems.size !== 1 ? "s" : ""} selected
                </p>
                <p className="text-sm text-muted-foreground">
                  {favourites.size} favourite{favourites.size !== 1 ? "s" : ""} •
                  {albumItems.size} for album
                </p>
              </div>
              <div className="flex gap-2">
                <Textarea
                  placeholder="Add comments or revision requests..."
                  value={selectionComments}
                  onChange={(e) => setSelectionComments(e.target.value)}
                  className="h-32"
                />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button variant="brand" onClick={submitSelection} disabled={selectedItems.size === 0 || submitting} className="w-auto">
                {submitting ? "Submitting..." : <><ArrowRight className="mr-2 h-4 w-4" />Submit Selection</>}
              </Button>
              <Button variant="outline" onClick={() => setSelectionMode(false)}>
                Cancel
              </Button>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[...albums.entries()].map(([albumName, items]) => (
            <div key={albumName} className="col-span-1">
              <h3 className="text-lg font-semibold text-text-primary mb-3">{albumName}</h3>
              <div className="grid md:grid-cols-3 gap-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="relative group cursor-pointer aspect-[4/5] overflow-hidden rounded-lg border border-border"
                  >
                    {item.file_type === "video" ? (
                      <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                        <Camera className="h-8 w-8 text-gray-500" />
                        <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                          VIDEO
                        </div>
                      </div>
                    ) : (
                      <Image
                        src={item.thumbnail_url || item.file_url}
                        alt={item.alt_text || "Gallery photo"}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        priority={false}
                        width={400}
                        height={500}
                      />
                    )}
                    {selectionMode && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="flex flex-col gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleSelection(item.id);
                            }}
                            className={cn(
                              "bg-white text-brand-primary",
                              selectedItems.has(item.id) && "bg-brand-primary text-white"
                            )}
                          >
                            {selectedItems.has(item.id) ? (
                              <Check className="h-4 w-4" />
                            ) : (
                              <Heart className="h-4 w-4" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavourite(item.id);
                            }}
                            className={cn(
                              "bg-white text-yellow-500",
                              favourites.has(item.id) && "bg-yellow-500 text-white"
                            )}
                          >
                            <Heart className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleAlbum(item.id);
                            }}
                            className={cn(
                              "bg-white text-brand-primary",
                              albumItems.has(item.id) && "bg-brand-primary text-white"
                            )}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                    {selectionMode && selectedItems.has(item.id) && (
                      <div className="absolute top-2 left-2 bg-brand-primary text-white rounded-full p-1">
                        <Check className="h-3 w-3" />
                      </div>
                    )}
                    {selectionMode && favourites.has(item.id) && !selectedItems.has(item.id) && (
                      <div className="absolute top-2 right-2 bg-yellow-500 text-white rounded-full p-1">
                        <Heart className="h-3 w-3 fill-current" />
                      </div>
                    )}
                    {selectionMode && albumItems.has(item.id) && !selectedItems.has(item.id) && !favourites.has(item.id) && (
                      <div className="absolute bottom-2 right-2 bg-brand-primary text-white rounded-full p-1">
                        <Plus className="h-3 w-3" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {!selectionMode && media.length === 0 && (
          <div className="text-center py-20 text-text-muted">
            <Camera className="h-12 w-12 mb-4" />
            <p>No photos in this gallery yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}