import { auth } from "@clerk/nextjs/server"
import { Plus, Workflow } from "lucide-react"
import { redirect } from "next/navigation"

import { Button } from "@/components/ui/button"
import {
  createResearchWorkflowsAction,
  createWorkflowAction,
} from "@/features/workflows/actions"
import { generateSlug } from "@/features/workflows/lib/generate-slug"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

export default async function Page() {
  const { isAuthenticated } = await auth()

  if (!isAuthenticated) {
    redirect("/sign-in")
  }

  const createWorkflow = createWorkflowAction.bind(null, generateSlug())
  const createFresherWorkflow = createWorkflowAction.bind(
    null,
    "Top 5 Software Companies – Fresher Openings"
  )
  const createCourseFeeWorkflow = createWorkflowAction.bind(
    null,
    "JECRC University Courses & Fee Structure"
  )
  const createAiModelWorkflow = createWorkflowAction.bind(
    null,
    "Top 5 AI Models in the Market"
  )
  const createDigitalMarketingWorkflow = createWorkflowAction.bind(
    null,
    "Top Digital Marketing Companies"
  )

  return (
    <div className="flex min-h-svh bg-background">
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon" className="size-10 [&_svg]:size-5">
            <Workflow />
          </EmptyMedia>
          <EmptyTitle className="text-base">No workflow selected</EmptyTitle>
          <EmptyDescription className="max-w-xs text-base">
            Select a workflow from the sidebar
            <br/>
            or create a new one to get started.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <form action={createWorkflow}>
            <Button type="submit" size="lg">
              <Plus data-icon="inline-start" />
              New workflow
            </Button>
          </form>
          <form action={createFresherWorkflow}>
            <Button type="submit" variant="outline" size="sm">
              Find Top 5 Fresher Openings
            </Button>
          </form>
          <form action={createCourseFeeWorkflow}>
            <Button type="submit" variant="outline" size="sm">
              Find JECRC Courses &amp; Fees
            </Button>
          </form>
          <form action={createAiModelWorkflow}>
            <Button type="submit" variant="outline" size="sm">
              Compare Top 5 AI Models
            </Button>
          </form>
          <form action={createDigitalMarketingWorkflow}>
            <Button type="submit" variant="outline" size="sm">
              Find Digital Marketing Companies
            </Button>
          </form>
          <form action={createResearchWorkflowsAction}>
            <Button type="submit" variant="secondary" size="sm">
              Add All Research Workflows Separately
            </Button>
          </form>
        </EmptyContent>
      </Empty>
    </div>
  )
}
