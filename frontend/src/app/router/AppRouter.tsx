import { Route, Routes } from "react-router";
import { MainLayout } from "../layouts/MainLayout";
import { PostsPage } from "../../pages/posts/PostsPage";
import { PostPage } from "../../pages/post/PostPage";
import { LoginPage } from "../../pages/login/LoginPage";
import { RegisterPage } from "../../pages/register/RegisterPage";
import { ProfilePage } from "../../pages/profile/ProfilePage";
import { NotFoundPage } from "../../pages/not-found/NotFoundPage";

export function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<PostsPage />} />
                <Route path="/posts" element={<PostsPage />} />
                <Route path="/posts/:id" element={<PostPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}
