"use client";
import React from "react";
import ReactFlow, { Background, Edge, Node } from "reactflow";
import "reactflow/dist/style.css";

type Status =
  | "پیش فاکتور"
  | "در انتظار پرداخت"
  | "رد پیش فاکتور"
  | "پرداخت شده"
  | "ارسال شده"
  | "تحویل شده"
  | "منقضی شده"
  | "ارجاع به پشتیبانی";

interface History {
  from_status: Status;
  to_status: Status;
  changed_at: string;
}

interface Invoice {
  id: number;
  status_display: Status;
  total_price: number;
  buyer: { full_name: string };
  seller: { full_name: string };
  history: History[];
}

const mockInvoice: Invoice = {
  id: 1234,
  status_display: "ارسال شده",
  total_price: 250000,
  buyer: { full_name: "علی رضایی" },
  seller: { full_name: "مریم محمدی" },
  history: [
    {
      from_status: "پیش فاکتور",
      to_status: "در انتظار پرداخت",
      changed_at: "2025-09-24T10:15:00",
    },
    {
      from_status: "در انتظار پرداخت",
      to_status: "پرداخت شده",
      changed_at: "2025-09-24T10:30:00",
    },
    {
      from_status: "پرداخت شده",
      to_status: "ارسال شده",
      changed_at: "2025-09-25T08:00:00",
    },
  ],
};

const makeNodes = (current: Status): Node[] => {
  const nodes: Node[] = [
    { id: "پیش فاکتور", position: { x: 0, y: 0 }, data: { label: "پیش فاکتور" } },
    { id: "رد پیش فاکتور", position: { x: -200, y: 120 }, data: { label: "رد پیش فاکتور" } },
    { id: "در انتظار پرداخت", position: { x: 0, y: 120 }, data: { label: "در انتظار پرداخت" } },
    { id: "منقضی شده", position: { x: 200, y: 120 }, data: { label: "منقضی شده" } },
    { id: "پرداخت شده", position: { x: 0, y: 240 }, data: { label: "پرداخت شده" } },
    { id: "ارسال شده", position: { x: 0, y: 360 }, data: { label: "ارسال شده" } },
    { id: "ارجاع به پشتیبانی", position: { x: 200, y: 360 }, data: { label: "ارجاع به پشتیبانی" } },
    { id: "تحویل شده", position: { x: -200, y: 360 }, data: { label: "تحویل شده" } },
  ];

  return nodes.map((n) => ({
    ...n,
    style: {
      padding: 8,
      borderRadius: 8,
      fontSize: 12,
      border: current === n.id ? "2px solid #2563eb" : "1px solid #d1d5db",
      background: current === n.id ? "#dbeafe" : "#fff",
      width: 110,
      textAlign: "center",
    },
  }));
};

const makeEdges = (history: History[]): Edge[] => {
  const pathEdges = history.map((h) => `${h.from_status}->${h.to_status}`);

  const edges: [Status, Status][] = [
    ["پیش فاکتور", "رد پیش فاکتور"],
    ["پیش فاکتور", "در انتظار پرداخت"],
    ["پیش فاکتور", "منقضی شده"],
    ["در انتظار پرداخت", "پرداخت شده"],
    ["در انتظار پرداخت", "منقضی شده"],
    ["پرداخت شده", "ارسال شده"],
    ["پرداخت شده", "ارجاع به پشتیبانی"],
    ["ارسال شده", "تحویل شده"],
    ["ارسال شده", "ارجاع به پشتیبانی"],
  ];

  return edges.map(([src, tgt], idx) => {
    const id = `${src}->${tgt}`;
    const active = pathEdges.includes(id);
    return {
      id: `edge-${idx}`,
      source: src,
      target: tgt,
      animated: active,
      style: {
        stroke: active ? "green" : "gray",
        strokeWidth: active ? 2 : 1,
      },
    };
  });
};

export default function Page() {
  const invoice = mockInvoice;
  const nodes = makeNodes(invoice.status_display);
  const edges = makeEdges(invoice.history);

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6 font-sans">
      <div className="border rounded-xl p-4 shadow-sm bg-white">
        <h1 className="text-lg font-bold mb-2">فاکتور #{invoice.id}</h1>
        <p>
          <strong>خریدار:</strong> {invoice.buyer.full_name}
        </p>
        <p>
          <strong>فروشنده:</strong> {invoice.seller.full_name}
        </p>
        <p>
          <strong>مبلغ کل:</strong>{" "}
          {invoice.total_price.toLocaleString("fa-IR")} تومان
        </p>
        <p className="mt-2 inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
          وضعیت فعلی: {invoice.status_display}
        </p>
      </div>

      <div className="border rounded-xl p-4 shadow-sm bg-white h-[500px]">
        <ReactFlow nodes={nodes} edges={edges} fitView>
          <Background gap={20} size={1} color="#f0f0f0" />
        </ReactFlow>
      </div>
    </div>
  );
}
