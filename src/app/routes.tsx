import { createBrowserRouter } from "react-router";
import HomePage from "./pages/HomePage";
import DesignAssistantPage from "./pages/DesignAssistantPage";
import ProductPlannerPage from "./pages/ProductPlannerPage";
import Figma2FridaPage from "./pages/Figma2FridaPage";
import CodeCopilotPage from "./pages/CodeCopilotPage";
import CliTerminalPage from "./pages/CliTerminalPage";
import CodemodsPage from "./pages/CodemodsPage";
import CodeGuardPage from "./pages/CodeGuardPage";
import SoftwareIntelligencePage from "./pages/SoftwareIntelligencePage";
import CognitiveTestingPage from "./pages/CognitiveTestingPage";
import CognitiveAutomationPlatformPage from "./pages/CognitiveAutomationPlatformPage";
import GenerativeAiEnterprisePage from "./pages/GenerativeAiEnterprisePage";
import ECommercePage from "./pages/ECommercePage";
import DynamicPricingPage from "./pages/DynamicPricingPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/design-assistant",
    element: <DesignAssistantPage />,
  },
  {
    path: "/product-planner",
    element: <ProductPlannerPage />,
  },
  {
    path: "/figma-2-frida",
    element: <Figma2FridaPage />,
  },
  {
    path: "/code-copilot",
    element: <CodeCopilotPage />,
  },
  {
    path: "/cli-terminal",
    element: <CliTerminalPage />,
  },
  {
    path: "/codemods",
    element: <CodemodsPage />,
  },
  {
    path: "/code-guard",
    element: <CodeGuardPage />,
  },
  {
    path: "/software-intelligence",
    element: <SoftwareIntelligencePage />,
  },
  {
    path: "/cognitive-testing",
    element: <CognitiveTestingPage />,
  },
  {
    path: "/cognitive-automation-platform",
    element: <CognitiveAutomationPlatformPage />,
  },
  {
    path: "/generative-ai-enterprise",
    element: <GenerativeAiEnterprisePage />,
  },
  {
    path: "/ecommerce",
    element: <ECommercePage />,
  },
  {
    path: "/dynamic-pricing",
    element: <DynamicPricingPage />,
  },
]);