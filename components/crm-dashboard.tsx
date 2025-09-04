"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Users,
  UserX,
  UserCheck,
  ShoppingCart,
  Bell,
  Search,
  Filter,
  Phone,
  Mail,
  Calendar,
  TrendingUp,
  TrendingDown,
  Menu,
  X,
} from "lucide-react"

interface MetricCardProps {
  title: string
  value: string
  change: string
  trend: "up" | "down"
  icon: React.ReactNode
  color: string
}

interface Lead {
  id: string
  name: string
  company: string
  email: string
  phone: string
  status: "new" | "contacted" | "qualified" | "proposal"
  value: string
  lastContact: string
}

interface Notification {
  id: string
  type: "lead" | "meeting" | "task"
  message: string
  time: string
  isRead: boolean
}

const MetricCard = ({ title, value, change, trend, icon, color }: MetricCardProps) => (
  <Card className="bg-white border-gray-200 hover:shadow-lg transition-shadow">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
      <div className={`p-2 rounded-lg ${color}`}>{icon}</div>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold text-black">{value}</div>
      <div className="flex items-center text-xs text-gray-500 mt-1">
        {trend === "up" ? (
          <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
        ) : (
          <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
        )}
        {change} from last month
      </div>
    </CardContent>
  </Card>
)

export function CRMDashboard() {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)

  const metrics = [
    {
      title: "Total Leads",
      value: "2,847",
      change: "+12.5%",
      trend: "up" as const,
      icon: <Users className="h-4 w-4 text-white" />,
      color: "bg-black",
    },
    {
      title: "Dropouts (Rejected)",
      value: "342",
      change: "-8.2%",
      trend: "down" as const,
      icon: <UserX className="h-4 w-4 text-white" />,
      color: "bg-red-500",
    },
    {
      title: "Continues",
      value: "1,892",
      change: "+15.3%",
      trend: "up" as const,
      icon: <UserCheck className="h-4 w-4 text-white" />,
      color: "bg-purple-600",
    },
    {
      title: "Sales Orders",
      value: "613",
      change: "+23.1%",
      trend: "up" as const,
      icon: <ShoppingCart className="h-4 w-4 text-white" />,
      color: "bg-green-500",
    },
  ]

  const leads: Lead[] = [
    {
      id: "1",
      name: "John Smith",
      company: "Tech Corp",
      email: "john@techcorp.com",
      phone: "+1 (555) 123-4567",
      status: "new",
      value: "$25,000",
      lastContact: "2 hours ago",
    },
    {
      id: "2",
      name: "Sarah Johnson",
      company: "Design Studio",
      email: "sarah@designstudio.com",
      phone: "+1 (555) 987-6543",
      status: "qualified",
      value: "$45,000",
      lastContact: "1 day ago",
    },
    {
      id: "3",
      name: "Mike Wilson",
      company: "Marketing Inc",
      email: "mike@marketing.com",
      phone: "+1 (555) 456-7890",
      status: "proposal",
      value: "$32,000",
      lastContact: "3 days ago",
    },
  ]

  const notifications: Notification[] = [
    {
      id: "1",
      type: "lead",
      message: "New lead added: Emma Davis from StartupXYZ",
      time: "5 minutes ago",
      isRead: false,
    },
    {
      id: "2",
      type: "meeting",
      message: "Meeting scheduled with John Smith at 3:00 PM",
      time: "1 hour ago",
      isRead: false,
    },
    {
      id: "3",
      type: "task",
      message: "Follow up with Sarah Johnson - proposal sent",
      time: "2 hours ago",
      isRead: true,
    },
    {
      id: "4",
      type: "lead",
      message: "Lead status updated: Mike Wilson moved to negotiation",
      time: "4 hours ago",
      isRead: true,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-800"
      case "contacted":
        return "bg-yellow-100 text-yellow-800"
      case "qualified":
        return "bg-purple-100 text-purple-800"
      case "proposal":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full bg-black text-white transition-all duration-300 ${
          isSidebarCollapsed ? "w-16" : "w-64"
        } p-6`}
      >
        <div className="flex items-center justify-between mb-8">
          {!isSidebarCollapsed && (
            <div>
              <h1 className="text-xl font-bold">CRM Dashboard</h1>
              <p className="text-gray-400 text-sm">Sales Management</p>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="text-white hover:bg-purple-600 hover:text-white p-2"
          >
            {isSidebarCollapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
          </Button>
        </div>

        <nav className="space-y-2">
          <Button
            variant="ghost"
            className={`w-full text-white hover:bg-purple-600 hover:text-white ${
              isSidebarCollapsed ? "justify-center px-2" : "justify-start"
            }`}
          >
            <Users className={`h-4 w-4 ${!isSidebarCollapsed ? "mr-3" : ""}`} />
            {!isSidebarCollapsed && "Leads"}
          </Button>
          <Button
            variant="ghost"
            className={`w-full text-gray-400 hover:bg-gray-800 hover:text-white ${
              isSidebarCollapsed ? "justify-center px-2" : "justify-start"
            }`}
          >
            <Phone className={`h-4 w-4 ${!isSidebarCollapsed ? "mr-3" : ""}`} />
            {!isSidebarCollapsed && "Contacts"}
          </Button>
          <Button
            variant="ghost"
            className={`w-full text-gray-400 hover:bg-gray-800 hover:text-white ${
              isSidebarCollapsed ? "justify-center px-2" : "justify-start"
            }`}
          >
            <ShoppingCart className={`h-4 w-4 ${!isSidebarCollapsed ? "mr-3" : ""}`} />
            {!isSidebarCollapsed && "Orders"}
          </Button>
          <Button
            variant="ghost"
            className={`w-full text-gray-400 hover:bg-gray-800 hover:text-white ${
              isSidebarCollapsed ? "justify-center px-2" : "justify-start"
            }`}
          >
            <Calendar className={`h-4 w-4 ${!isSidebarCollapsed ? "mr-3" : ""}`} />
            {!isSidebarCollapsed && "Calendar"}
          </Button>
          <Button
            variant="ghost"
            className={`w-full text-gray-400 hover:bg-gray-800 hover:text-white ${
              isSidebarCollapsed ? "justify-center px-2" : "justify-start"
            }`}
          >
            <Mail className={`h-4 w-4 ${!isSidebarCollapsed ? "mr-3" : ""}`} />
            {!isSidebarCollapsed && "Email"}
          </Button>
        </nav>
      </div>

      {/* Main Content */}
      <div className={`transition-all duration-300 p-6 ${isSidebarCollapsed ? "ml-16" : "ml-64"}`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-black">Dashboard Overview</h2>
            <p className="text-gray-600">Welcome back! Here's what's happening with your sales.</p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Avatar>
              <AvatarImage src="/diverse-user-avatars.png" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => (
            <MetricCard key={index} {...metric} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Leads Table */}
          <div className="lg:col-span-2">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="text-black">Recent Leads</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {leads.map((lead) => (
                    <div
                      key={lead.id}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                      onClick={() => setSelectedLead(lead)}
                    >
                      <div className="flex items-center space-x-4">
                        <Avatar>
                          <AvatarImage
                            src={`/abstract-geometric-shapes.png?height=40&width=40&query=${lead.name} avatar`}
                          />
                          <AvatarFallback>
                            {lead.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium text-black">{lead.name}</h4>
                          <p className="text-sm text-gray-600">{lead.company}</p>
                          <p className="text-xs text-gray-500">{lead.email}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(lead.status)}>{lead.status}</Badge>
                        <p className="text-sm font-medium text-black mt-1">{lead.value}</p>
                        <p className="text-xs text-gray-500">{lead.lastContact}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Notifications Panel */}
          <div>
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="flex items-center text-black">
                  <Bell className="h-5 w-5 mr-2" />
                  Recent Notifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-3 rounded-lg border ${
                        notification.isRead ? "bg-gray-50 border-gray-200" : "bg-purple-50 border-purple-200"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className={`text-sm ${notification.isRead ? "text-gray-600" : "text-black font-medium"}`}>
                            {notification.message}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                        </div>
                        {!notification.isRead && <div className="w-2 h-2 bg-purple-600 rounded-full mt-1"></div>}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* User Info Card */}
            <Card className="bg-white mt-6">
              <CardHeader>
                <CardTitle className="text-black">User Info</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src="/user-profile-illustration.png" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium text-black">John Doe</h4>
                    <p className="text-sm text-gray-600">Sales Manager</p>
                    <p className="text-xs text-gray-500">john.doe@company.com</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">This Month</span>
                    <span className="font-medium text-black">$127,500</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-gray-600">Target</span>
                    <span className="font-medium text-purple-600">$150,000</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
