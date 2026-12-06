import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/createAccount")({
  component: CreateAccountPage,
});

function CreateAccountPage() {
  return <div>Hello "/createAccount"!</div>;
}
