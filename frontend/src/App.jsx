import {
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import ProtectedRoute from "./routes/ProtectedRoute";
import RoleProtectedRoute from "./routes/RoleProtectedRoute";

import MainLayout from "./layouts/MainLayout";

import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/dashboard/DashboardPage";
import LeadsPage from "./pages/leads/LeadsPage";
import PipelinePage from "./pages/leads/PipelinePage";
import EmployeesPage from "./pages/employees/EmployeesPage";
import AttendancePage from "./pages/attendance/AttendancePage";
import TasksPage from "./pages/tasks/TasksPage";
import ProjectsPage from "./pages/projects/ProjectsPage";
import ChatPage from "./pages/ChatPage";
import ReportsPage from "./pages/ReportsPage";
import InventoryPage from "./pages/inventory/InventoryPage";
import SupportPage from "./pages/support/SupportPage";
import ActivityPage from "./pages/activity/ActivityPage";
import NotificationsPage from "./pages/NotificationsPage";
import ProfilePage from "./pages/profile/ProfilePage";
import EditProfilePage from "./pages/profile/EditProfilePage";
import DocumentsPage from "./pages/documents/DocumentsPage";
import FinancePage from "./pages/finance/FinancePage";
import CustomersPage from "./pages/customers/CustomersPage";
import AIAssistantPage from "./pages/AIAssistantPage";
import RegisterPage from "./pages/RegisterPage";
import UserManagementPage from "./pages/UserManagementPage";
import CreateProjectPage from "./pages/projects/CreateProjectPage";
import CreateInvoicePage from "./pages/finance/CreateInvoicePage";
import UploadDocumentPage from "./pages/documents/UploadDocumentPage";
import CreateProductPage from "./pages/inventory/CreateProductPage";
import CreateCustomerPage from "./pages/customers/CreateCustomerPage";
import CreateEmployeePage from "./pages/employees/CreateEmployeePage";
import CreateLeadPage from "./pages/leads/CreateLeadPage";
import MarkAttendancePage from "./pages/attendance/MarkAttendancePage";
import CreateTaskPage from "./pages/tasks/CreateTaskPage";
import CreateTicketPage from "./pages/support/CreateTicketPage";
import EditLeadPage from "./pages/Leads/EditLeadPage";
import AnalyticsDashboard from "./pages/dashboard/AnalyticsDashboard";

function App() {

    return (

        <Routes>

            {/* DEFAULT */}

            <Route
                index
                element={
                    <Navigate to="/login" />
                }
            />

            {/* LOGIN */}

            <Route
                path="/login"
                element={<LoginPage />}
            />

            <Route
                path="/register"
                element={<RegisterPage />}
            />

            {/* MAIN PROTECTED LAYOUT */}

            <Route
                path="/"
                element={

                    <ProtectedRoute>

                        <MainLayout />

                    </ProtectedRoute>
                }
            >

                {/* COMMON */}

                <Route
                    path="dashboard"
                    element={<DashboardPage />}
                />

                <Route
                    path="tasks"
                    element={<TasksPage />}
                />

                <Route
                    path="/tasks/create"
                    element={<CreateTaskPage />}
                />

                <Route
                    path="projects"
                    element={<ProjectsPage />}
                />

                <Route
                    path="chat"
                    element={<ChatPage />}
                />

                <Route
                    path="activity"
                    element={<ActivityPage />}
                />

                <Route
                    path="notifications"
                    element={<NotificationsPage />}
                />

                <Route
                    path="profile"
                    element={<ProfilePage />}
                />

                <Route
                    path="edit-profile"
                    element={<EditProfilePage />}
                />

                <Route
                    path="documents"
                    element={<DocumentsPage />}
                />

                <Route
                    path="/documents/upload"
                    element={<UploadDocumentPage />}
                />

                {/* SALES */}

                <Route
                    path="leads"
                    element={

                        <RoleProtectedRoute
                            allowedRoles={[

                                "SUPERADMIN",

                                "MANAGER",

                                "SALES",
                            ]}
                        >

                            <LeadsPage />

                        </RoleProtectedRoute>
                    }
                />

                <Route

                    path="/analytics"

                    element={

                        <ProtectedRoute>

                            <AnalyticsDashboard />

                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/leads/create"
                    element={
                        <ProtectedRoute>
                            <CreateLeadPage />
                        </ProtectedRoute>
                    }
                />

                <Route

                    path="/leads/edit/:id"

                    element={

                        <ProtectedRoute>

                            <EditLeadPage />

                        </ProtectedRoute>
                    }
                />

                <Route
                    path="pipeline"
                    element={

                        <RoleProtectedRoute
                            allowedRoles={[

                                "SUPERADMIN",

                                "MANAGER",

                                "SALES",
                            ]}
                        >

                            <PipelinePage />

                        </RoleProtectedRoute>
                    }
                />

                <Route
                    path="customers"
                    element={

                        <RoleProtectedRoute
                            allowedRoles={[

                                "SUPERADMIN",

                                "SALES",
                            ]}
                        >

                            <CustomersPage />

                        </RoleProtectedRoute>
                    }
                />

                <Route
                    path="/customers/create"
                    element={
                        <ProtectedRoute>
                            <CreateCustomerPage />
                        </ProtectedRoute>
                    }
                />

                {/* HR */}

                <Route
                    path="employees"
                    element={

                        <RoleProtectedRoute
                            allowedRoles={[

                                "SUPERADMIN",

                                "HR",
                            ]}
                        >

                            <EmployeesPage />

                        </RoleProtectedRoute>
                    }
                />

                <Route
                    path="/employees/create"
                    element={
                        <ProtectedRoute>
                            <CreateEmployeePage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="attendance"
                    element={

                        <RoleProtectedRoute
                            allowedRoles={[

                                "SUPERADMIN",

                                "HR",

                                "MANAGER",
                            ]}
                        >

                            <AttendancePage />

                        </RoleProtectedRoute>
                    }
                />

                <Route
                    path="/attendance/mark"
                    element={
                        <ProtectedRoute>
                            <MarkAttendancePage />
                        </ProtectedRoute>
                    }
                />

                {/* MANAGER */}

                <Route
                    path="inventory"
                    element={

                        <RoleProtectedRoute
                            allowedRoles={[

                                "SUPERADMIN",

                                "MANAGER",
                            ]}
                        >

                            <InventoryPage />

                        </RoleProtectedRoute>
                    }
                />

                <Route
                    path="/inventory/create"
                    element={
                        <ProtectedRoute>
                            <CreateProductPage />
                        </ProtectedRoute>
                    }
                />

                {/* SUPER ADMIN */}

                <Route
                    path="reports"
                    element={

                        <RoleProtectedRoute
                            allowedRoles={[
                                "SUPERADMIN"
                            ]}
                        >

                            <ReportsPage />

                        </RoleProtectedRoute>
                    }
                />

                <Route
                    path="finance"
                    element={

                        <RoleProtectedRoute
                            allowedRoles={[
                                "SUPERADMIN"
                            ]}
                        >

                            <FinancePage />

                        </RoleProtectedRoute>
                    }
                />

                <Route
                    path="/finance/create"
                    element={
                        <ProtectedRoute>
                            <CreateInvoicePage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="ai-assistant"
                    element={

                        <RoleProtectedRoute
                            allowedRoles={[
                                "SUPERADMIN"
                            ]}
                        >

                            <AIAssistantPage />

                        </RoleProtectedRoute>
                    }
                />

                {/* SUPPORT */}

                <Route
                    path="support"
                    element={

                        <RoleProtectedRoute
                            allowedRoles={[

                                "SUPERADMIN",

                                "SUPPORT",
                            ]}
                        >

                            <SupportPage />

                        </RoleProtectedRoute>
                    }
                />

                <Route
                    path="/support/create"
                    element={
                        <ProtectedRoute>
                            <CreateTicketPage />
                        </ProtectedRoute>
                    }
                />
                
                <Route
                    path="users"
                    element={

                        <RoleProtectedRoute
                            allowedRoles={[
                                "SUPERADMIN"
                            ]}
                        >

                            <UserManagementPage />

                        </RoleProtectedRoute>
                    }
                />

                <Route
                    path="projects/create"
                    element={

                        <RoleProtectedRoute
                            allowedRoles={[

                                "SUPERADMIN",

                                "COMPANYADMIN",

                                "MANAGER",
                            ]}
                        >

                            <CreateProjectPage />

                        </RoleProtectedRoute>
                    }
                />

            </Route>

        </Routes>
    );
}

export default App;