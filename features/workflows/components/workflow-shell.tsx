"use client"

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import type { Edge, OnConnect } from "@xyflow/react"
import { useLiveblocksFlow } from "@liveblocks/react-flow"
import { useEffect, useRef } from "react"
import { Canvas } from "@/features/workflows/components/canvas"
import { RightSidebar } from "@/features/workflows/components/right-sidebar"
import { ConsolePanel } from "@/features/workflows/components/console-panel"
import {
  nodeRegistry,
  type StepNodeType,
} from "@/features/workflows/nodes/node-registry"
import type { WorkflowGraph } from "@/lib/db/schema"

const initialNodes: StepNodeType[] = [
  {
    id: "start",
    type: "step",
    position: { x: 0, y: 0 },
    data: {
      type: "start",
      kind: "trigger",
      title: "Start",
      values: {},
    },
  },
  {
    id: "open-url",
    type: "step",
    position: { x: 260, y: 0 },
    data: {
      type: "open-url",
      kind: "action",
      title: "Open JECRC University",
      values: { url: "https://jecrcuniversity.edu.in/programs/" },
    },
  },
  {
    id: "extract-university-deans",
    type: "step",
    position: { x: 560, y: 0 },
    data: {
      type: "extract",
      kind: "action",
      title: "Extract University Deans",
      values: {
        instruction:
          "Extract every school name, dean name, designation, and official email shown on this JECRC University Programs page. Return the results as a structured list.",
      },
    },
  },
  {
    id: "open-college-directory",
    type: "step",
    position: { x: 860, y: 0 },
    data: {
      type: "open-url",
      kind: "action",
      title: "Open JECRC College Directory",
      values: { url: "https://jecrcfoundation.com/search/registrar/" },
    },
  },
  {
    id: "extract-college-dean",
    type: "step",
    position: { x: 1160, y: 0 },
    data: {
      type: "extract",
      kind: "action",
      title: "Extract College Dean",
      values: {
        instruction:
          "Extract the dean name, dean role, phone number, principal name, and official contact details from this JECRC College directory page. Return the results as a structured list.",
      },
    },
  },
]

const initialEdges: Edge[] = [
  { id: "start-to-open-url", source: "start", target: "open-url" },
  {
    id: "open-url-to-extract-university-deans",
    source: "open-url",
    target: "extract-university-deans",
  },
  {
    id: "extract-university-deans-to-open-college-directory",
    source: "extract-university-deans",
    target: "open-college-directory",
  },
  {
    id: "open-college-directory-to-extract-college-dean",
    source: "open-college-directory",
    target: "extract-college-dean",
  },
]

const fresherOpeningNodes: StepNodeType[] = [
  {
    id: "start",
    type: "step",
    position: { x: 0, y: 0 },
    data: { type: "start", kind: "trigger", title: "Start", values: {} },
  },
  {
    id: "open-amazon-careers",
    type: "step",
    position: { x: 280, y: 0 },
    data: {
      type: "open-url",
      kind: "action",
      title: "Open Amazon Careers",
      values: {
        url: "https://www.amazon.jobs/en/search?category%5B%5D=software-development&country%5B%5D=IND&industry_experience=less_than_1_year&sort=recent",
      },
    },
  },
  {
    id: "extract-amazon-openings",
    type: "step",
    position: { x: 580, y: 0 },
    data: {
      type: "extract",
      kind: "action",
      title: "Extract Amazon Openings",
      values: {
        instruction:
          "Extract current India software jobs suitable for freshers or candidates with 0-1 years of experience. Return title, location, job ID, posted date, qualifications, and application URL.",
      },
    },
  },
  {
    id: "open-microsoft-careers",
    type: "step",
    position: { x: 880, y: 0 },
    data: {
      type: "open-url",
      kind: "action",
      title: "Open Microsoft Careers",
      values: {
        url: "https://jobs.careers.microsoft.com/global/en/search?q=software%20engineer&lc=India",
      },
    },
  },
  {
    id: "extract-microsoft-openings",
    type: "step",
    position: { x: 1180, y: 0 },
    data: {
      type: "extract",
      kind: "action",
      title: "Extract Microsoft Openings",
      values: {
        instruction:
          "Extract current India software engineering roles marked for students, graduates, entry level, or 0-2 years. Return title, location, requisition ID, qualifications, and application URL.",
      },
    },
  },
  {
    id: "open-google-careers",
    type: "step",
    position: { x: 1480, y: 0 },
    data: {
      type: "open-url",
      kind: "action",
      title: "Open Google Careers",
      values: {
        url: "https://www.google.com/about/careers/applications/jobs/results/?q=software%20engineer&location=India",
      },
    },
  },
  {
    id: "extract-google-openings",
    type: "step",
    position: { x: 1780, y: 0 },
    data: {
      type: "extract",
      kind: "action",
      title: "Extract Google Openings",
      values: {
        instruction:
          "Extract current India software roles suitable for students, new graduates, or early-career candidates. Return title, location, job ID, qualifications, and application URL.",
      },
    },
  },
  {
    id: "open-adobe-careers",
    type: "step",
    position: { x: 2080, y: 0 },
    data: {
      type: "open-url",
      kind: "action",
      title: "Open Adobe Careers",
      values: {
        url: "https://careers.adobe.com/us/en/search-results?keywords=software%20engineer&location=India",
      },
    },
  },
  {
    id: "extract-adobe-openings",
    type: "step",
    position: { x: 2380, y: 0 },
    data: {
      type: "extract",
      kind: "action",
      title: "Extract Adobe Openings",
      values: {
        instruction:
          "Extract current India software engineering roles suitable for freshers, graduates, interns, or early-career candidates. Return title, location, job ID, qualifications, and application URL.",
      },
    },
  },
  {
    id: "open-salesforce-careers",
    type: "step",
    position: { x: 2680, y: 0 },
    data: {
      type: "open-url",
      kind: "action",
      title: "Open Salesforce Careers",
      values: {
        url: "https://careers.salesforce.com/en/jobs/?search=software%20engineer&location=India",
      },
    },
  },
  {
    id: "extract-salesforce-openings",
    type: "step",
    position: { x: 2980, y: 0 },
    data: {
      type: "extract",
      kind: "action",
      title: "Extract Salesforce Openings",
      values: {
        instruction:
          "Extract current India software roles suitable for freshers, graduates, interns, or early-career candidates. Return title, location, job ID, qualifications, and application URL.",
      },
    },
  },
  {
    id: "email-fresher-openings",
    type: "step",
    position: { x: 3280, y: 0 },
    data: {
      type: "send-email",
      kind: "action",
      title: "Email Fresher Openings",
      values: {
        to: "suyashagarwal261@gmail.com, mohit.parashar@jecrcu.edu.in",
        subject: "Top 5 Software Companies - Fresher Openings",
        body:
          "Amazon:\n{{ extract-amazon-openings.extraction }}\n\nMicrosoft:\n{{ extract-microsoft-openings.extraction }}\n\nGoogle:\n{{ extract-google-openings.extraction }}\n\nAdobe:\n{{ extract-adobe-openings.extraction }}\n\nSalesforce:\n{{ extract-salesforce-openings.extraction }}",
      },
    },
  },
]

const fresherOpeningEdges: Edge[] = fresherOpeningNodes.slice(1).map((node, index) => ({
  id: `fresher-opening-${index}`,
  source: fresherOpeningNodes[index].id,
  target: node.id,
}))

const researchRecipients =
  "suyashagarwal261@gmail.com, mohit.parashar@jecrcu.edu.in"

function makeResearchWorkflow({
  prefix,
  title,
  pages,
  emailSubject,
  emailBody,
}: {
  prefix: string
  title: string
  pages: Array<{ label: string; url: string; instruction: string }>
  emailSubject: string
  emailBody: string
}): [StepNodeType[], Edge[]] {
  const start: StepNodeType = {
    id: `${prefix}-start`,
    type: "step",
    position: { x: 0, y: 0 },
    data: { type: "start", kind: "trigger", title: "Start", values: {} },
  }
  const pageNodes = pages.flatMap((page, index) => {
    const openId = `${prefix}-open-${index}`
    const extractId = `${prefix}-extract-${index}`
    return [
      {
        id: openId,
        type: "step",
        position: { x: 300 + index * 300, y: 0 },
        data: {
          type: "open-url",
          kind: "action",
          title: `Open ${page.label}`,
          values: { url: page.url },
        },
      },
      {
        id: extractId,
        type: "step",
        position: { x: 300 + index * 300, y: 220 },
        data: {
          type: "extract",
          kind: "action",
          title: `Extract ${page.label}`,
          values: { instruction: page.instruction },
        },
      },
    ] as StepNodeType[]
  })
  const email: StepNodeType = {
    id: `${prefix}-email`,
    type: "step",
    position: { x: 300 + pages.length * 300, y: 220 },
    data: {
      type: "send-email",
      kind: "action",
      title: `Email ${title}`,
      values: {
        to: researchRecipients,
        subject: emailSubject,
        body: emailBody,
      },
    },
  }
  const nodes = [start, ...pageNodes, email]
  const edges: Edge[] = []
  let previousId = start.id
  for (let index = 0; index < pages.length; index += 1) {
    const openId = `${prefix}-open-${index}`
    const extractId = `${prefix}-extract-${index}`
    edges.push(
      { id: `${prefix}-edge-open-${index}`, source: previousId, target: openId },
      { id: `${prefix}-edge-extract-${index}`, source: openId, target: extractId },
    )
    previousId = extractId
  }
  edges.push({ id: `${prefix}-edge-email`, source: previousId, target: email.id })
  return [nodes, edges]
}

const [courseFeeNodes, courseFeeEdges] = makeResearchWorkflow({
  prefix: "jecrc-course-fee",
  title: "JECRC Course & Fee Details",
  pages: [
    {
      label: "JECRC University Courses",
      url: "https://jecrcuniversity.edu.in/programs/",
      instruction:
        "Extract all current JECRC University schools, programs, specializations, durations, eligibility requirements, and official source links.",
    },
    {
      label: "JECRC University Fees",
      url: "https://jecrcuniversity.edu.in/fee/",
      instruction:
        "Extract the current 2026-27 fee structure for every course, including tuition fee, other fee, annual fee, admission/alumni fee, installments, and duration. Return a clean table.",
    },
  ],
  emailSubject: "JECRC University Courses and Fee Structure",
  emailBody:
    "Courses:\n{{ jecrc-course-fee-extract-0.extraction }}\n\nFees:\n{{ jecrc-course-fee-extract-1.extraction }}",
})

const [aiModelNodes, aiModelEdges] = makeResearchWorkflow({
  prefix: "top-ai-models",
  title: "Top 5 AI Models",
  pages: [
    {
      label: "AI Model Market Research",
      url: "https://www.google.com/search?q=top+5+AI+models+in+the+market+2026+official+sources",
      instruction:
        "Identify the five leading currently available AI models in the market. Verify each model against its official provider page and return provider, model name, strengths, context window if available, pricing link, and official source URL. Clearly label the ranking as an informed current comparison, not an official universal ranking.",
    },
  ],
  emailSubject: "Top 5 AI Models in the Market",
  emailBody: "AI model comparison:\n{{ top-ai-models-extract-0.extraction }}",
})

const [digitalMarketingNodes, digitalMarketingEdges] = makeResearchWorkflow({
  prefix: "digital-marketing-companies",
  title: "Top Digital Marketing Companies",
  pages: [
    {
      label: "Digital Marketing Company Research",
      url: "https://www.google.com/search?q=top+digital+marketing+companies+India+2026+official+websites",
      instruction:
        "Identify ten leading digital marketing companies in India from current reputable sources. For each, extract company name, city, services, industries served, official website, and evidence/source link. Explain that there is no single official ranking and show the selection criteria.",
    },
  ],
  emailSubject: "Top Digital Marketing Companies in India",
  emailBody:
    "Digital marketing companies:\n{{ digital-marketing-companies-extract-0.extraction }}",
})

const genericInitialNodes: StepNodeType[] = [
  {
    id: "start",
    type: "step",
    position: { x: 0, y: 0 },
    data: {
      type: "start",
      kind: "trigger",
      title: "Start",
      values: {},
    },
  },
]

const jecrcTemplateNodeIds = new Set([
  "open-url",
  "extract-university-deans",
  "open-college-directory",
  "extract-college-dean",
])

interface WorkflowShellProps {
  workflowId: string
  initialGraph?: WorkflowGraph
  workflowName: string
}

export function WorkflowShell({
  workflowId,
  initialGraph,
  workflowName,
}: WorkflowShellProps) {
  const isJecrcWorkflow =
    workflowName === "Find JECRC University & College Deans"
  const isFresherOpeningWorkflow =
    workflowName === "Top 5 Software Companies – Fresher Openings"
  const isCourseFeeWorkflow =
    workflowName === "JECRC University Courses & Fee Structure"
  const isAiModelWorkflow = workflowName === "Top 5 AI Models in the Market"
  const isDigitalMarketingWorkflow =
    workflowName === "Top Digital Marketing Companies"
  const hasCleanedStaleRoom = useRef(false)
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, onDelete } =
    useLiveblocksFlow<StepNodeType, Edge>({
      suspense: true,
      nodes: {
        initial: initialGraph?.nodes?.length
          ? initialGraph.nodes
          : isJecrcWorkflow
            ? initialNodes
            : isFresherOpeningWorkflow
              ? fresherOpeningNodes
              : isCourseFeeWorkflow
                ? courseFeeNodes
                : isAiModelWorkflow
                  ? aiModelNodes
                  : isDigitalMarketingWorkflow
                    ? digitalMarketingNodes
            : genericInitialNodes,
      },
      edges: {
        initial: initialGraph?.edges?.length
          ? initialGraph.edges
          : isJecrcWorkflow
            ? initialEdges
            : isFresherOpeningWorkflow
              ? fresherOpeningEdges
              : isCourseFeeWorkflow
                ? courseFeeEdges
                : isAiModelWorkflow
                  ? aiModelEdges
                  : isDigitalMarketingWorkflow
                    ? digitalMarketingEdges
            : [],
      },
    })

  // Hydrate an existing default room from the saved database graph. Rooms
  // created before the graph was persisted can contain only Start.
  useEffect(() => {
    if (isJecrcWorkflow) return

    // A room may have been created before the generic workflow template was
    // introduced and still contain the JECRC starter nodes in Liveblocks.
    // Clear that stale room state for non-JECRC workflows.
    if (!initialGraph?.nodes?.length) {
      if (hasCleanedStaleRoom.current) return
      hasCleanedStaleRoom.current = true

      const staleNodeChanges = nodes
        .filter((node) => jecrcTemplateNodeIds.has(node.id))
        .map((node) => ({ type: "remove" as const, id: node.id }))
      const staleEdgeChanges = edges
        .filter((edge) => edge.id.includes("jecrc") ||
          edge.source === "open-url" ||
          edge.target === "open-url" ||
          edge.source === "extract-university-deans" ||
          edge.target === "extract-university-deans" ||
          edge.source === "open-college-directory" ||
          edge.target === "open-college-directory" ||
          edge.source === "extract-college-dean" ||
          edge.target === "extract-college-dean")
        .map((edge) => ({ type: "remove" as const, id: edge.id }))

      if (staleNodeChanges.length) onNodesChange(staleNodeChanges)
      if (staleEdgeChanges.length) onEdgesChange(staleEdgeChanges)
      return
    }

    if (nodes.length > 1) return

    const savedNodeIds = new Set(initialGraph.nodes.map((node) => node.id))
    const nodeChanges = [
      ...nodes
        .filter((node) => !savedNodeIds.has(node.id))
        .map((node) => ({ type: "remove" as const, id: node.id })),
      ...initialGraph.nodes
        .filter((node) => !nodes.some((current) => current.id === node.id))
        .map((node) => ({ type: "add" as const, item: node })),
    ]
    const edgeChanges = initialGraph.edges
      .filter((edge) => !edges.some((current) => current.id === edge.id))
      .map((edge) => ({ type: "add" as const, item: edge }))

    if (nodeChanges.length) onNodesChange(nodeChanges)
    if (edgeChanges.length) onEdgesChange(edgeChanges)
  }, [
    edges,
    initialGraph,
    isJecrcWorkflow,
    nodes,
    onEdgesChange,
    onNodesChange,
  ])
  const handleConnect: OnConnect = (connection) => {
    onConnect(connection)

    const sourceNode = nodes.find((node) => node.id === connection.source)
    const targetNode = nodes.find((node) => node.id === connection.target)

    if (!sourceNode || !targetNode) {
      return
    }

    const sourceDefinition = nodeRegistry[sourceNode.data.type]
    const targetDefinition = nodeRegistry[targetNode.data.type]
    if (!sourceDefinition || !targetDefinition) {
      return
    }

    const sourceOutputs = sourceDefinition.outputs ?? []
    const targetFields = targetDefinition.fields
    const matchingOutput = sourceOutputs.find((output) =>
      targetFields.some((field) => field.key === output.path)
    )

    if (!matchingOutput) {
      return
    }

    const targetField = targetFields.find(
      (field) => field.key === matchingOutput.path
    )

    if (!targetField) {
      return
    }

    onNodesChange([
      {
        type: "replace",
        id: targetNode.id,
        item: {
          ...targetNode,
          data: {
            ...targetNode.data,
            values: {
              ...targetNode.data.values,
              [targetField.key]: `{{ ${sourceNode.id}.${matchingOutput.path} }}`,
            },
          },
        },
      },
    ])
  }

  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="size-full"
      data-workflow-id={workflowId}
    >
      <ResizablePanel minSize="30rem">
        <ResizablePanelGroup orientation="vertical">
          <ResizablePanel minSize="18rem">
            <Canvas
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={handleConnect}
              onDelete={onDelete}
            />
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize="10rem" minSize="8rem">
            <ConsolePanel />
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize="16rem" minSize="14rem" maxSize="36rem">
        <RightSidebar workflowId={workflowId} onNodesChange={onNodesChange} />
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}
