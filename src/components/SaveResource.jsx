
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";
import "../style/saveResource.css";

function SaveResource({ resourceId }) {
    const navigate = useNavigate();

    const [saved, setSaved] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        async function checkSaved() {
            const { data: { user }, error: authError } =
                await supabase.auth.getUser();

            if (authError || !user) {
                setLoading(false);
                return;
            }

            const { data, error } = await supabase
                .from("saved_resources")
                .select("id")
                .eq("user_id", user.id)
                .eq("resource_id", resourceId)
                .maybeSingle();

            if (error) {
                console.error("Error checking saved resource:", error);
            } else {
                setSaved(!!data);
            }

            setLoading(false);
        }

        if (resourceId) {
            checkSaved();
        }
    }, [resourceId]);

    async function toggleSave() {
        if (saving || loading) return;

        setSaving(true);

        const { data: { user }, error: authError } =
            await supabase.auth.getUser();

        if (authError || !user) {
            setSaving(false);
            navigate("/login");
            return;
        }

        if (saved) {
            const { error } = await supabase
                .from("saved_resources")
                .delete()
                .eq("user_id", user.id)
                .eq("resource_id", resourceId);

            if (error) {
                console.error("Error removing resource:", error);
                alert("Could not remove this resource.");
            } else {
                setSaved(false);
            }
        } else {
            const { error } = await supabase
                .from("saved_resources")
                .insert({
                    user_id: user.id,
                    resource_id: resourceId
                });

            if (error) {
                console.error("SAVE ERROR:", error);
                alert(error.message);
            } else {
                setSaved(true);
            }
        }

        setSaving(false);
    }

    return (
        <button
            className={`saveResource ${saved ? "isSaved" : ""}`}
            onClick={toggleSave}
            disabled={loading || saving}
        >
            {loading
                ? "Loading..."
                : saved
                    ? "♥ Saved"
                    : "♡ Save Resource"}
        </button>
    );
}

export default SaveResource;
