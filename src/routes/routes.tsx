import { createBrowserRouter } from "react-router-dom";
import LayoutWrapper from "@/components/layout/layout-wrapper";
import { DashboardContent } from "@/components/pages/dashboard-content";
import CRMDropOuts from "@/components/pages/crm/dropouts";
import CRMContinues from "@/components/pages/crm/continues";
import CRMSalesOrder from "@/components/pages/crm/sales-order";
import { DynamicTableDemo } from "@/components/common/dynamic-table-demo";
import LeadComponent from "@/components/pages/crm/leads";

const routeCongig = [
    {
        path: "/",
        element: <LayoutWrapper />,
        handle: {
            crumb: () => "Dashboard"
        },
        children: [
            {
                index: true,
                element: <DashboardContent />,
            },
            {
                path: "leads",
                element: <LeadComponent />,
                handle: {
                    crumb: () => "Leads"
                }
            },
            {
                path: "dropouts",
                element: <CRMDropOuts />,
                handle: {
                    crumb: () => "DropOuts"
                }
            },
            {
                path: "continues",
                element: <CRMContinues />,
                handle: {
                    crumb: () => "Continues"
                }
            },
            {
                path: "sales-orders",
                element: <CRMSalesOrder />,
                handle: {
                    crumb: () => "Sales Orders"
                }
            },
            {
                path: "demo",
                element: <DynamicTableDemo />,
                handle: {
                    crumb: () => "Dynamic Table Demo"
                }
            },
        ]
    }
]

const routes = createBrowserRouter(routeCongig)
export default routes