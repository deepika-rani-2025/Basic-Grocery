

export async function GET(req) {
  const coupons = [
    { code: "SAVE10", type: "percent", discount: 10 },
    { code: "FLAT50", type: "fixed", discount: 50 }
  ];

  return new Response(JSON.stringify({ coupons }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
}
