import { forward } from "@/lib/forward";

export async function POST(request: Request) {
  return forward(request, "partners-consultant");
}
