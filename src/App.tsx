import {GitHubBanner, Refine,} from "@refinedev/core";
import {DevtoolsPanel, DevtoolsProvider} from "@refinedev/devtools";
import {RefineKbar, RefineKbarProvider} from "@refinedev/kbar";

import routerProvider, {
    DocumentTitleHandler,
    UnsavedChangesNotifier,
} from "@refinedev/react-router";
import {BrowserRouter, Outlet, Route, Routes} from "react-router";
import "./App.css";
import {Toaster} from "./components/refine-ui/notification/toaster";
import {useNotificationProvider} from "./components/refine-ui/notification/use-notification-provider";
import {ThemeProvider} from "./components/refine-ui/theme/theme-provider";
import {dataProvider} from "./providers/data";
import Dashboard from "@/pages/dashboard.tsx";
import {Layout} from "@/components/refine-ui/layout/layout.tsx";
import {BookOpen, FileQuestion, Home, ScrollTextIcon} from "lucide-react";
import SubjectsList from "@/pages/Subjects/list.tsx";
import SubjectsCreate from "@/pages/Subjects/create.tsx";
import List from "@/pages/quizzes/list.tsx";
import QuizzesList from "@/pages/quizzes/list.tsx";
import QuizzesCreate from "@/pages/quizzes/create.tsx";
import ExamList from "@/pages/exams/list.tsx";
import ExamCreate from "@/pages/exams/create.tsx";

function App() {
    return (
        <BrowserRouter>
            <RefineKbarProvider>
                <ThemeProvider>
                    <DevtoolsProvider>
                        <Refine
                            dataProvider={dataProvider}
                            notificationProvider={useNotificationProvider()}
                            routerProvider={routerProvider}
                            options={{
                                syncWithLocation: true,
                                warnWhenUnsavedChanges: true,
                                projectId: "Z1RJfA-ame3ys-RgC8mc",
                            }}
                            resources={[
                                {
                                    name: "Dashboard",
                                    list: "/",
                                    meta: { label: "Home", icon: <Home/>}
                                },
                                {
                                    name: "subjects",
                                    list: "/subjects",
                                    create: "/subjects/create.tsx",
                                    meta: { label: "Subjects", icon: <BookOpen/>}
                                },
                                {
                                    name: 'quizzes',
                                    list: '/quizzes',
                                    create: '/quizzes/create.tsx',
                                    meta: { label: 'Quizzes', icon: <FileQuestion/>}
                                },
                                {
                                    name: 'exams',
                                    list: '/exams',
                                    create: '/exams/create.tsx',
                                    meta: { label: 'Exams', icon: <ScrollTextIcon/>}
                                }
                            ]}
                        >
                            <Routes>
                                <Route element={
                                    <Layout>
                                        <Outlet/>
                                    </Layout>
                                }>
                                    <Route path="/" element={<Dashboard/>}/>
                                    <Route path="/subjects">
                                        <Route index element={<SubjectsList/>}/>
                                        <Route path="create" element={<SubjectsCreate/>}/>
                                    </Route>
                                    <Route path="/quizzes">
                                        <Route index element={<QuizzesList/>}/>
                                        <Route path="create" element={<QuizzesCreate/>}/>
                                    </Route>
                                    <Route path="/exams">
                                        <Route index element={<ExamList/>}/>
                                        <Route path="create" element={<ExamCreate/>}/>
                                    </Route>

                                </Route>
                            </Routes>
                            <Toaster/>
                            <RefineKbar/>
                            <UnsavedChangesNotifier/>
                            <DocumentTitleHandler/>
                        </Refine>
                        <DevtoolsPanel/>
                    </DevtoolsProvider>
                </ThemeProvider>
            </RefineKbarProvider>
        </BrowserRouter>
    );
}

export default App;
