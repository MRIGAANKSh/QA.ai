"use client";

import React, { useState, useEffect } from "react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { TestCase } from "./UserRepoList";
import {
    Play,
    CheckCircle2,
    XCircle,
    Loader2,
    Terminal,
    ExternalLink,
    Globe,
    Code,
    PlayCircle,
    ChevronRight,
    Sparkles,
    Database,
    SlidersHorizontal,
    ChevronDown,
    ChevronUp,
} from "lucide-react";
import axios from "axios";

type Props = {
    isOpen: boolean;
    onClose: () => void;
    testCases: TestCase[];
    repository: any;
};

type RunResult = {
    testCaseId: number;
    status: "idle" | "generating" | "running" | "passed" | "failed";
    logs: string[];
    error?: string;
    sessionId?: string;
    sessionUrl?: string;
    browserbaseScript?: string;
};

export default function TestExecutionModal({ isOpen, onClose, testCases, repository }: Props) {
    const [baseUrl, setBaseUrl] = useState("http://localhost:3000");
    const [currentIdx, setCurrentIdx] = useState<number>(-1);
    const [isExecuting, setIsExecuting] = useState(false);
    const [results, setResults] = useState<Record<number, RunResult>>({});
    const [selectedDetailId, setSelectedDetailId] = useState<number | null>(null);
    const [executionMode, setExecutionMode] = useState<"cache" | "generate">("cache");
    const [customPrompt, setCustomPrompt] = useState("");
    const [showOptions, setShowOptions] = useState(false);
    // Mobile: show queue or detail panel
    const [mobileView, setMobileView] = useState<"queue" | "detail">("queue");

    useEffect(() => {
        if (isOpen && testCases.length > 0) {
            const initial: Record<number, RunResult> = {};
            testCases.forEach((tc) => {
                const tcStatus = (tc as any).status;
                const tcLogs = (tc as any).logs;
                const hasPreviousLogs = Array.isArray(tcLogs) && tcLogs.length > 0;
                initial[tc.id] = {
                    testCaseId: tc.id,
                    status: (tcStatus === "passed" || tcStatus === "failed") ? tcStatus : "idle",
                    logs: hasPreviousLogs ? tcLogs : ["Waiting to run..."],
                    browserbaseScript: tc.browserbaseScript || undefined,
                    sessionId: (tc as any).sessionId || (tc as any).session_id || undefined,
                    sessionUrl: (tc as any).sessionUrl || (tc as any).session_url || undefined,
                };
            });
            setResults(initial);
            setSelectedDetailId(testCases[0].id);
            setCurrentIdx(-1);
            setIsExecuting(false);
            setCustomPrompt("");
            setBaseUrl(repository?.targetDomain || repository?.websiteUrl || "http://localhost:3000");
            const hasMissingScript = testCases.some(tc => !tc.browserbaseScript);
            setExecutionMode(hasMissingScript ? "generate" : "cache");
        }
    }, [isOpen, testCases, repository]);

    useEffect(() => {
        if (!isExecuting || currentIdx < 0 || currentIdx >= testCases.length) {
            if (currentIdx >= testCases.length) setIsExecuting(false);
            return;
        }

        const runTest = async () => {
            const currentTestCase = testCases[currentIdx];
            const tcId = currentTestCase.id;
            setSelectedDetailId(tcId);
            const isRegenerating = executionMode === "generate" || !results[tcId]?.browserbaseScript;

            setResults((prev) => ({
                ...prev,
                [tcId]: {
                    ...prev[tcId],
                    status: isRegenerating ? "generating" : "running",
                    logs: [isRegenerating
                        ? "[SYSTEM] Connecting to AI agent to analyze files and generate script..."
                        : "[SYSTEM] Found pre-generated script cached in database, preparing execution..."],
                },
            }));

            try {
                const res = await axios.post("/api/test-cases/run", {
                    testCaseId: tcId,
                    baseUrl: baseUrl.trim(),
                    mode: executionMode,
                    customPrompt: customPrompt.trim(),
                });
                const data = res.data;
                setResults((prev) => ({
                    ...prev,
                    [tcId]: {
                        testCaseId: tcId,
                        status: data.status,
                        logs: data.logs || [],
                        browserbaseScript: data.browserbaseScript,
                        sessionId: data.sessionId,
                        sessionUrl: data.sessionUrl,
                        error: data.error,
                    },
                }));
            } catch (err: any) {
                const errMsg = err.response?.data?.error || err.message || "Execution failed";
                setResults((prev) => ({
                    ...prev,
                    [tcId]: {
                        ...prev[tcId],
                        status: "failed",
                        error: errMsg,
                        logs: [...(prev[tcId]?.logs || []), `[SYSTEM ERROR] ${errMsg}`],
                    },
                }));
            }

            setCurrentIdx((prev) => prev + 1);
        };

        runTest();
    }, [isExecuting, currentIdx, testCases, baseUrl, executionMode]);

    const startExecution = () => {
        const resetResults: Record<number, RunResult> = {};
        testCases.forEach((tc) => {
            resetResults[tc.id] = {
                testCaseId: tc.id,
                status: "idle",
                logs: ["Queued..."],
                browserbaseScript: tc.browserbaseScript || undefined,
            };
        });
        setResults(resetResults);
        setIsExecuting(true);
        setCurrentIdx(0);
        setSelectedDetailId(testCases[0].id);
    };

    const stopExecution = () => {
        setIsExecuting(false);
        setCurrentIdx(-1);
    };

    const currentSelectedResult = selectedDetailId ? results[selectedDetailId] : null;
    const currentSelectedTestCase = testCases.find((tc) => tc.id === selectedDetailId);

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="w-[calc(100vw-16px)] max-w-5xl h-[92dvh] sm:h-[90vh] flex flex-col p-0 gap-0 bg-white rounded-2xl shadow-2xl border overflow-hidden select-none">

                {/* ── Header ── */}
                <div className="border-b px-4 py-3 sm:px-6 sm:py-4 shrink-0">
                    <DialogHeader>
                        <DialogTitle className="text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2">
                            <PlayCircle className="text-primary h-5 w-5 shrink-0" />
                            <span className="truncate">Browserbase Cloud Test Runner</span>
                        </DialogTitle>
                        <DialogDescription className="text-gray-500 text-xs sm:text-sm hidden sm:block">
                            Run automation scripts in the cloud using Browserbase headless infrastructure.
                        </DialogDescription>
                    </DialogHeader>
                </div>

                {/* ── Config bar ── */}
                <div className="flex flex-col bg-gray-50 px-4 py-3 sm:px-5 sm:py-4 border-b gap-3 shrink-0">
                    {/* URL + buttons */}
                    <div className="flex flex-col xs:flex-row gap-2 items-stretch xs:items-end">
                        <div className="flex-1 space-y-1">
                            <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                                <Globe className="h-3 w-3 text-primary" /> Target URL
                            </label>
                            <Input
                                placeholder="http://localhost:3000"
                                value={baseUrl}
                                onChange={(e) => setBaseUrl(e.target.value)}
                                disabled={isExecuting}
                                className="bg-white border-gray-300 font-mono text-xs h-9 shadow-xs"
                            />
                        </div>
                        <div className="flex gap-2 shrink-0">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setShowOptions(!showOptions)}
                                className={`h-9 px-3 text-xs gap-1 border-gray-300 ${showOptions ? "bg-primary/5 text-primary border-primary/30" : ""}`}
                            >
                                <SlidersHorizontal className="h-3.5 w-3.5" />
                                <span className="hidden sm:inline">Options</span>
                                {showOptions ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                            </Button>
                            {!isExecuting ? (
                                <Button 
                                    onClick={startExecution}
                                    className="h-9 bg-primary hover:bg-primary/95 text-white font-medium px-4 gap-1.5 text-xs"
                                >
                                    <Play className="h-3.5 w-3.5 fill-white" />
                                    <span>Start Execution</span>
                                </Button>
                            ) : (
                                <Button
                                    onClick={stopExecution}
                                    variant="destructive"
                                    className="h-9 px-4 font-medium gap-1.5 text-xs"
                                >
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" /> Stop
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Advanced options */}
                    {showOptions && (
                        <div className="pt-3 border-t border-gray-200/60 grid grid-cols-1 sm:grid-cols-3 gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
                            <div className="sm:col-span-1 space-y-1">
                                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Run Mode</span>
                                <div className="grid grid-cols-2 bg-gray-200/60 p-1 rounded-lg border border-gray-200">
                                    <button
                                        type="button"
                                        disabled={isExecuting}
                                        onClick={() => setExecutionMode("cache")}
                                        className={`flex items-center justify-center gap-1 py-1.5 rounded-md text-[11px] font-semibold transition-all ${executionMode === "cache" ? "bg-white text-gray-800 shadow-xs" : "text-gray-500 hover:text-gray-700"} disabled:opacity-50`}
                                    >
                                        <Database className="h-3 w-3" /> Cached
                                    </button>
                                    <button
                                        type="button"
                                        disabled={isExecuting}
                                        onClick={() => setExecutionMode("generate")}
                                        className={`flex items-center justify-center gap-1 py-1.5 rounded-md text-[11px] font-semibold transition-all ${executionMode === "generate" ? "bg-white text-gray-800 shadow-xs" : "text-gray-500 hover:text-gray-700"} disabled:opacity-50`}
                                    >
                                        <Sparkles className="h-3 w-3 text-yellow-600" /> AI Regen
                                    </button>
                                </div>
                            </div>
                            <div className="sm:col-span-2 space-y-1">
                                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Custom Instructions</span>
                                <textarea
                                    placeholder="e.g. Always login before executing protected routes..."
                                    value={customPrompt}
                                    onChange={(e) => setCustomPrompt(e.target.value)}
                                    disabled={isExecuting || executionMode === "cache"}
                                    rows={2}
                                    className="w-full rounded-md border border-gray-300 px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary disabled:opacity-50 disabled:bg-gray-100 resize-none"
                                />
                            </div>
                        </div>
                    )}
                </div>

                {/* ── Mobile tab switcher ── */}
                <div className="flex border-b md:hidden shrink-0">
                    <button
                        onClick={() => setMobileView("queue")}
                        className={`flex-1 py-2 text-xs font-semibold transition-colors ${mobileView === "queue" ? "border-b-2 border-primary text-primary" : "text-gray-500"}`}
                    >
                        Queue ({testCases.length})
                    </button>
                    <button
                        onClick={() => setMobileView("detail")}
                        className={`flex-1 py-2 text-xs font-semibold transition-colors ${mobileView === "detail" ? "border-b-2 border-primary text-primary" : "text-gray-500"}`}
                    >
                        Console
                    </button>
                </div>

                {/* ── Main panel ── */}
                <div className="flex-1 overflow-hidden flex">

                    {/* Queue — hidden on mobile when detail is active */}
                    <div className={`
                        w-full md:w-64 lg:w-72 border-r bg-gray-50/50 flex flex-col overflow-hidden
                        ${mobileView === "queue" ? "flex" : "hidden"} md:flex
                    `}>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-3 pt-3 pb-1 shrink-0">
                            Execution Queue
                        </p>
                        <div className="flex-1 overflow-y-auto p-2 flex flex-col gap-1.5">
                            {testCases.map((tc, index) => {
                                const res = results[tc.id];
                                const isActive = selectedDetailId === tc.id;
                                const isRunning = currentIdx === index && isExecuting;

                                return (
                                    <div
                                        key={tc.id}
                                        onClick={() => {
                                            setSelectedDetailId(tc.id);
                                            setMobileView("detail");
                                        }}
                                        className={`p-2.5 rounded-lg border cursor-pointer transition-all ${
                                            isActive
                                                ? "bg-white border-primary shadow-sm ring-1 ring-primary/20"
                                                : "bg-white border-gray-200 hover:border-gray-300"
                                        }`}
                                    >
                                        <div className="flex justify-between items-start gap-1 mb-0.5">
                                            <h4 className="font-semibold text-xs text-gray-800 line-clamp-1 flex-1">{tc.title}</h4>
                                            <ChevronRight className={`h-3.5 w-3.5 text-gray-400 shrink-0 transition-transform ${isActive ? "rotate-90 text-primary" : ""}`} />
                                        </div>
                                        <p className="text-[11px] text-gray-400 line-clamp-1 mb-2">{tc.description}</p>
                                        <div className="flex justify-between items-center">
                                            <Badge variant="outline" className="text-[10px] font-mono capitalize h-5">
                                                {tc.type}
                                            </Badge>
                                            <StatusBadge status={res?.status || "idle"} isRunning={isRunning} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Detail panel */}
                    <div className={`
                        flex-1 flex flex-col bg-white overflow-hidden
                        ${mobileView === "detail" ? "flex" : "hidden"} md:flex
                    `}>
                        {currentSelectedTestCase ? (
                            <>
                                {/* Detail header */}
                                <div className="px-3 py-2.5 sm:px-4 sm:py-3 border-b bg-gray-50/50 flex flex-wrap justify-between items-start gap-2 shrink-0">
                                    <div className="min-w-0">
                                        {/* Back button on mobile */}
                                        <button
                                            onClick={() => setMobileView("queue")}
                                            className="md:hidden text-[10px] text-primary font-semibold mb-1 flex items-center gap-0.5"
                                        >
                                            ← Queue
                                        </button>
                                        <h3 className="font-bold text-sm text-gray-800 truncate max-w-[200px] xs:max-w-xs sm:max-w-none">
                                            {currentSelectedTestCase.title}
                                        </h3>
                                        <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-2">
                                            Expected: {currentSelectedTestCase.expectedResult}
                                        </p>
                                    </div>
                                    {currentSelectedResult?.sessionUrl && (
                                        <Button
                                            onClick={() => window.open(currentSelectedResult.sessionUrl, "_blank")}
                                            variant="outline"
                                            size="sm"
                                            className="h-7 text-xs gap-1 border-primary/30 text-primary hover:bg-primary/5 shrink-0"
                                        >
                                            <ExternalLink className="h-3 w-3" /> Recording
                                        </Button>
                                    )}
                                </div>

                                {/* Code + logs */}
                                <div className="flex-1 flex flex-col p-3 sm:p-4 gap-3 overflow-y-auto">
                                    {currentSelectedResult?.browserbaseScript && (
                                        <div className="rounded-lg border overflow-hidden shrink-0">
                                            <div className="bg-gray-100 px-3 py-1.5 border-b flex items-center gap-1.5">
                                                <Code className="h-3 w-3 text-primary" />
                                                <span className="text-[11px] font-semibold text-gray-600">Generated Playwright Script</span>
                                            </div>
                                            <pre className="p-3 bg-gray-950 text-emerald-400 font-mono text-[10px] sm:text-[11px] leading-relaxed overflow-x-auto max-h-32 sm:max-h-40">
                                                {currentSelectedResult.browserbaseScript}
                                            </pre>
                                        </div>
                                    )}

                                    {/* Terminal */}
                                    <div className="flex-1 flex flex-col rounded-lg border overflow-hidden min-h-40">
                                        <div className="bg-gray-950 px-3 py-2 border-b border-gray-800 flex items-center justify-between shrink-0">
                                            <span className="text-[11px] font-semibold flex items-center gap-1.5 text-emerald-400 font-mono">
                                                <Terminal className="h-3 w-3" /> Console Output
                                            </span>
                                            <Badge variant="secondary" className="bg-gray-800 text-gray-300 border-none text-[10px] uppercase h-5">
                                                {currentSelectedResult?.status || "idle"}
                                            </Badge>
                                        </div>
                                        <div className="flex-1 p-3 bg-gray-950 font-mono text-[10px] sm:text-[11px] text-gray-300 overflow-y-auto flex flex-col gap-1 select-text">
                                            {currentSelectedResult?.logs.map((log, lIdx) => (
                                                <div key={lIdx} className="leading-relaxed whitespace-pre-wrap break-all">
                                                    {log.startsWith("[SYSTEM]") ? (
                                                        <span className="text-blue-400">{log}</span>
                                                    ) : log.startsWith("[SYSTEM ERROR]") ? (
                                                        <span className="text-rose-400 font-semibold">{log}</span>
                                                    ) : log.startsWith("[BROWSER]") ? (
                                                        <span className="text-purple-400">{log}</span>
                                                    ) : (
                                                        <span>{log}</span>
                                                    )}
                                                </div>
                                            ))}
                                            {currentSelectedResult?.error && (
                                                <div className="text-red-400 font-bold mt-2 pt-2 border-t border-gray-800">
                                                    Error: {currentSelectedResult.error}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                                <Terminal className="h-10 w-10 text-gray-300 mb-3" />
                                <h3 className="font-bold text-gray-700">No Test Case Selected</h3>
                                <p className="text-xs text-gray-400 mt-1 max-w-xs">
                                    Choose a test from the queue to inspect its logs and code.
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* ── Footer ── */}
                <div className="border-t px-4 py-3 flex justify-end shrink-0">
                    <Button
                        variant="outline"
                        onClick={onClose}
                        disabled={isExecuting}
                        className="h-9 text-xs font-medium px-4"
                    >
                        Close & Refresh
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}

function StatusBadge({ status, isRunning }: { status: RunResult["status"]; isRunning: boolean }) {
    if (isRunning) {
        return (
            <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100 border-none flex gap-1 items-center animate-pulse text-[10px] h-5">
                <Loader2 className="h-2.5 w-2.5 animate-spin" /> Running
            </Badge>
        );
    }
    switch (status) {
        case "generating":
            return (
                <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100 border-none flex gap-1 items-center text-[10px] h-5">
                    <Loader2 className="h-2.5 w-2.5 animate-spin" /> Generating
                </Badge>
            );
        case "passed":
            return (
                <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 border-none flex gap-1 items-center text-[10px] h-5">
                    <CheckCircle2 className="h-2.5 w-2.5" /> Passed
                </Badge>
            );
        case "failed":
            return (
                <Badge className="bg-rose-100 text-rose-800 hover:bg-rose-100 border-none flex gap-1 items-center text-[10px] h-5">
                    <XCircle className="h-2.5 w-2.5" /> Failed
                </Badge>
            );
        default:
            return (
                <Badge variant="secondary" className="text-gray-600 text-[10px] h-5">
                    Queued
                </Badge>
            );
    }
}