import { Outlet } from "react-router";
import { Sidebar } from "../../components/Sidebar";
import styles from "./AppLayout.module.css";

export function AppLayout() {
    return (
        <>
            <div className={styles.AppLayoutSplit}>
                <Sidebar>
                    <button>Hey</button>
                    <button>Hey</button>
                    <button>Hey</button>
                    <button>Hey</button>
                </Sidebar>
                <Outlet />
            </div>
        </>
    );
}
