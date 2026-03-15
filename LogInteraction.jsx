import InteractionForm from "../components/InteractionForm";
import AIChat from "../components/AIChat";

function LogInteraction() {
    return (
        <div style={{ display: "flex", gap: "20px", padding: "20px" }}>

            <div className="container">
                <InteractionForm />
                <AIChat />
            </div>

        </div>
    );
}

export default LogInteraction;