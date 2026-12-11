import { Navigate, useParams } from "react-router";

export function Workspace() {
    const params = useParams();

    if (!params.workspaceId) {
        return <Navigate to="/signin" replace />;
    }

    return (
        <>
            <h1>workspace</h1>
        </>
    );
}
