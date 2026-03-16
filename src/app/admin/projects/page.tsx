"use client";

import { useState, useEffect } from 'react';
import { db, Project, ProjectType } from '@/lib/db';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Plus, Pencil, Trash2, Eye, EyeOff, Loader2, Upload, X } from 'lucide-react';
import { generateProjectDescription } from '@/ai/flows/generate-project-description';
import Image from 'next/image';

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState<Omit<Project, 'id' | 'createdAt'>>({
    title: '',
    shortDescription: '',
    projectType: 'Website',
    liveUrl: '',
    techStack: '',
    serviceCategory: '',
    isVisible: true,
    images: []
  });

  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    setProjects(db.getProjects());
  }, []);

  const handleSave = () => {
    if (!formData.title) {
      toast({ variant: "destructive", title: "Missing Title", description: "Please provide a project title." });
      return;
    }
    
    if (editingId) {
      db.updateProject(editingId, formData);
      toast({ title: "Project Updated" });
    } else {
      db.addProject(formData);
      toast({ title: "Project Added" });
    }
    setProjects(db.getProjects());
    setIsDialogOpen(false);
    resetForm();
  };

  const handleEdit = (p: Project) => {
    setFormData(p);
    setEditingId(p.id);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      db.deleteProject(id);
      setProjects(db.getProjects());
      toast({ title: "Project Deleted" });
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      shortDescription: '',
      projectType: 'Website',
      liveUrl: '',
      techStack: '',
      serviceCategory: '',
      isVisible: true,
      images: []
    });
    setEditingId(null);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    setIsUploading(true);
    const newImages: string[] = [...formData.images];
    
    try {
      for (const file of Array.from(files)) {
        if (newImages.length >= 5) break;

        const uploadData = new FormData();
        uploadData.append("file", file);

        const res = await fetch("/api/upload", {
          method: "POST",
          body: uploadData,
        });

        const data = await res.json();
        
        if (data && data.secure_url) {
          newImages.push(data.secure_url);
        } else {
          toast({ variant: "destructive", title: "Upload Failed", description: "Could not upload image to Cloudinary." });
        }
      }
      setFormData(prev => ({ ...prev, images: newImages }));
    } catch (error) {
      toast({ variant: "destructive", title: "Upload Error", description: "An error occurred during upload." });
    } finally {
      setIsUploading(false);
    }
  };

  const removeImage = (index: number) => {
    const newImages = [...formData.images];
    newImages.splice(index, 1);
    setFormData({ ...formData, images: newImages });
  };

  const handleAiGenerate = async () => {
    if (!formData.title || !formData.techStack || !formData.serviceCategory) {
      toast({ 
        variant: "destructive", 
        title: "Missing Info", 
        description: "Please fill Title, Tech Stack, and Service Category first." 
      });
      return;
    }

    setIsGenerating(true);
    try {
      const result = await generateProjectDescription({
        title: formData.title,
        shortDescription: formData.shortDescription,
        projectType: formData.projectType,
        liveUrl: formData.liveUrl,
        techStack: formData.techStack,
        serviceCategory: formData.serviceCategory
      });
      setFormData({ ...formData, shortDescription: result.generatedDescription });
      toast({ title: "AI Generation Complete" });
    } catch (error) {
      toast({ variant: "destructive", title: "AI Error", description: "Failed to generate description." });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold font-headline">Projects List</h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="bg-primary">
              <Plus className="mr-2 h-4 w-4" /> Add New Project
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingId ? 'Edit Project' : 'Add New Project'}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Title</label>
                  <Input value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} placeholder="Project Title" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Type</label>
                  <Select value={formData.projectType} onValueChange={(v: ProjectType) => setFormData({...formData, projectType: v})}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Website">Website</SelectItem>
                      <SelectItem value="App">App</SelectItem>
                      <SelectItem value="Graphic">Graphic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium">Description</label>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="sm" 
                    className="text-primary hover:bg-primary/10"
                    onClick={handleAiGenerate}
                    disabled={isGenerating}
                  >
                    {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
                    {isGenerating ? 'Generating...' : 'AI Suggest'}
                  </Button>
                </div>
                <Textarea 
                  value={formData.shortDescription} 
                  onChange={(e) => setFormData({...formData, shortDescription: e.target.value})} 
                  placeholder="Short project description..." 
                  className="h-32"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Tech Stack</label>
                  <Input value={formData.techStack} onChange={(e) => setFormData({...formData, techStack: e.target.value})} placeholder="React, Node.js, etc." />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category</label>
                  <Input value={formData.serviceCategory} onChange={(e) => setFormData({...formData, serviceCategory: e.target.value})} placeholder="e.g. E-commerce" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Live URL (optional)</label>
                <Input value={formData.liveUrl} onChange={(e) => setFormData({...formData, liveUrl: e.target.value})} placeholder="https://..." />
              </div>

              <div className="space-y-4">
                <label className="text-sm font-medium">Project Images (Max 5)</label>
                <div className="grid grid-cols-5 gap-2">
                  {formData.images.map((img, idx) => (
                    <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border">
                      <Image src={img} alt={`Project ${idx}`} fill className="object-cover" />
                      <button 
                        onClick={() => removeImage(idx)}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 shadow-md hover:bg-red-600 transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  {formData.images.length < 5 && (
                    <label className={`aspect-square flex flex-col items-center justify-center border-2 border-dashed rounded-lg ${isUploading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-slate-50'} transition-colors`}>
                      {isUploading ? <Loader2 className="h-6 w-6 text-muted-foreground mb-1 animate-spin" /> : <Upload className="h-6 w-6 text-muted-foreground mb-1" />}
                      <span className="text-[10px] text-muted-foreground">{isUploading ? 'Uploading...' : 'Upload'}</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        multiple 
                        className="hidden" 
                        onChange={handleImageUpload} 
                        disabled={isUploading}
                      />
                    </label>
                  )}
                </div>
              </div>

              <Button onClick={handleSave} className="bg-primary w-full mt-4">
                {editingId ? 'Update Project' : 'Create Project'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-none shadow-sm">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Preview</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">No projects found.</TableCell>
                </TableRow>
              ) : (
                projects.map((project) => (
                  <TableRow key={project.id}>
                    <TableCell>
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden border">
                        <Image 
                          src={project.images[0] || `https://picsum.photos/seed/${project.id}/100/100`} 
                          alt={project.title} 
                          fill 
                          className="object-cover" 
                        />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{project.title}</TableCell>
                    <TableCell>{project.projectType}</TableCell>
                    <TableCell>
                      {project.isVisible ? <Eye className="h-4 w-4 text-green-500" /> : <EyeOff className="h-4 w-4 text-red-500" />}
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button variant="ghost" size="icon" onClick={() => handleEdit(project)}><Pencil className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(project.id)}><Trash2 className="h-4 w-4" /></Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
