"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Calendar, Camera, Clock, Users, Edit, Plus } from "lucide-react";

const WORKFLOW_STAGES = [
  "Enquiry Received",
  "Quotation Sent",
  "Booking Confirmed",
  "Event Scheduled",
  "Photography Completed",
  "Files Backed Up",
  "Editing in Progress",
  "Client Review",
  "Final Delivery",
  "Project Completed",
];

const TASK_STATUS = ["pending", "in_progress", "completed", "blocked"] as const;

const stageCardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.4, },
  }),
};

const rowVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, } },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, } },
};

export default function AdminWorkflowPage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStage, setFilterStage] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    fetchTasks();
  }, [filterStage, filterStatus]);

  async function fetchTasks() {
    setLoading(true);
    try {
      let url = "/api/workflow";
      const params = new URLSearchParams();
      if (filterStage !== "all") params.set("stage", filterStage);
      if (filterStatus !== "all") params.set("status", filterStatus);
      if (params.toString()) url += `?${params.toString()}`;
      const res = await fetch(url);
      const data = await res.json();
      setTasks(data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function updateTaskStatus(id: string, status: string) {
    await fetch(`/api/workflow/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchTasks();
  }

  const filteredTasks = tasks.filter((t) => {
    const stageMatch = filterStage === "all" || t.stage === filterStage;
    const statusMatch = filterStatus === "all" || t.status === filterStatus;
    return stageMatch && statusMatch;
  });

  const stageCounts = WORKFLOW_STAGES.reduce((acc, stage) => {
    acc[stage] = tasks.filter((t) => t.stage === stage).length;
    return acc;
  }, {} as Record<string, number>);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">Workflow Management</h1>
          <p className="text-gray-500">Track each booking through the photography workflow</p>
        </div>
        <div className="flex gap-2">
          <Button variant="brand" size="sm">
            <Plus className="h-4 w-4 mr-2" /> Add Task
          </Button>
        </div>
      </motion.div>

      {/* Workflow Stage Overview */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="grid md:grid-cols-5 gap-4 mb-4"
      >
        {WORKFLOW_STAGES.map((stage, i) => (
          <motion.div
            key={stage}
            variants={stageCardVariants}
            custom={i}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="p-4 hover:border-brand-primary/50 transition-all cursor-pointer" onClick={() => setFilterStage(stage === filterStage ? "all" : stage)}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-text-primary">{stage}</span>
              <Badge variant="brand">
                {stageCounts[stage] || 0}
              </Badge>
            </div>
            <div className="h-1 w-full bg-accent/50 rounded-full">
              <div
                className="h-full bg-brand-primary rounded-full transition-all"
                style={{
                  width: tasks.length > 0 ? ((stageCounts[stage] || 0) / tasks.length) * 100 : 0,
                }}
              ></div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="flex gap-4"
      >
        <div className="flex-1">
          <div className="relative">
            <Input placeholder="Search tasks..." className="pl-9" />
          </div>
        </div>
        <div className="flex gap-2">
          <Select
            value={filterStatus}
            onValueChange={setFilterStatus}
          >
            <SelectTrigger>
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              {TASK_STATUS.map((s) => (
                <SelectItem key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
      >
        <Card>
          <CardHeader>
            <CardTitle>Project Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="p-8 text-center text-gray-500">Loading...</div>
            ) : filteredTasks.length === 0 ? (
              <div className="p-8 text-center text-gray-500">No tasks found.</div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Task</TableHead>
                      <TableHead>Stage</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Assigned To</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTasks.map((t, i) => (
                      <motion.tr
                        key={t.id}
                        variants={rowVariants}
                        style={{ transitionDelay: `${i * 0.05}s` }}
                      >
                        <TableCell>
                          <div className="font-medium">{t.title}</div>
                          <div className="text-xs text-muted-foreground">{t.description || ""}</div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{t.stage}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={t.status === "completed" ? "success" : t.status === "in_progress" ? "brand" : t.status === "blocked" ? "destructive" : "secondary" as any}
                            onClick={() => {
                              const next =
                                t.status === "pending" ? "in_progress" :
                                t.status === "in_progress" ? "completed" :
                                t.status === "completed" ? "pending" : "pending";
                              updateTaskStatus(t.id, next);
                            }}
                          >
                            {t.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{t.assigned_to || "Unassigned"}</TableCell>
                        <TableCell>{t.due_date || "—"}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" asChild>
                            <a href={`/admin/bookings/${t.booking_id}`}>
                              <Edit className="h-4 w-4" />
                            </a>
                          </Button>
                        </TableCell>
                      </motion.tr>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}

