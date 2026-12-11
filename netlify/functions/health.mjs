
export default async () => {
  return new Response(
    JSON.stringify({
      status: "ok",
      app: "ZOYPI Downloader",
      message: "Backend aktif"
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json"
      }
    }
  );
};
