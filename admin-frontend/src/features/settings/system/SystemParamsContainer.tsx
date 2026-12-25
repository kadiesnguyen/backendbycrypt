"use client";

import { useEffect, useState } from "react";
import { ErrorState } from "@/components/ui/ErrorState";
import { PageHeader } from "@/components/list/ListPageParts";
import { useI18n } from "@/lib/i18n/useI18n";
import { SystemParamsSkeleton } from "./SystemParamsSkeleton";
import { useSystemParams, useSystemParamsActions } from "./useSystemParams";

export function SystemParamsContainer() {
  const { t } = useI18n();
  const { data, isLoading, isError, error, refetch } = useSystemParams();
  const update = useSystemParamsActions();
  const [kefu, setKefu] = useState("");
  const [telegram, setTelegram] = useState("");
  const [chatScript, setChatScript] = useState("");
  const [chatScript2, setChatScript2] = useState("");
  const [chatName, setChatName] = useState("");
  const [chatName2, setChatName2] = useState("");
  const [footertext, setFootertext] = useState("");
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    if (!data?.data) return;
    setKefu(data.data.kefu ?? "");
    setTelegram(data.data.telegram ?? "");
    setChatScript(data.data.chat_script ?? "");
    setChatScript2(data.data.chat_script_2 ?? "");
    setChatName(data.data.chat_name ?? "");
    setChatName2(data.data.chat_name_2 ?? "");
    setFootertext(data.data.footertext ?? "");
  }, [data]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError(null);
    try {
      await update.mutateAsync({
        kefu,
        telegram,
        chat_script: chatScript,
        chat_script_2: chatScript2,
        chat_name: chatName.trim(),
        chat_name_2: chatName2.trim(),
        footertext,
      });
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : t("common.saveFailed"));
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader titleKey="page.system.title" descriptionKey="page.system.description" />
      {isLoading ? <SystemParamsSkeleton /> : null}
      {isError ? (
        <ErrorState
          message={error instanceof Error ? error.message : t("common.loadFailed")}
          retry={() => refetch()}
        />
      ) : null}
      {!isLoading && !isError ? (
        <form onSubmit={handleSave} className="max-w-2xl space-y-4 rounded-lg border border-border bg-surface p-6">
          {saveError ? <p className="text-sm text-danger">{saveError}</p> : null}
          <div>
            <label className="block text-sm">{t("page.system.kefu")}</label>
            <input
              value={kefu}
              onChange={(e) => setKefu(e.target.value)}
              className="mt-1 w-full rounded border border-border bg-surface-elevated px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm">{t("page.system.telegram")}</label>
            <input
              value={telegram}
              onChange={(e) => setTelegram(e.target.value)}
              className="mt-1 w-full rounded border border-border bg-surface-elevated px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-4">
            <p className="text-xs text-muted">{t("page.system.chatScriptHint")}</p>
            <p className="text-xs text-muted">{t("page.system.chatNameHint")}</p>
            <div>
              <label htmlFor="chat-name-1" className="block text-sm">{t("page.system.chatName1")}</label>
              <input
                id="chat-name-1"
                maxLength={50}
                value={chatName}
                onChange={(e) => setChatName(e.target.value)}
                className="mt-1 w-full rounded border border-border bg-surface-elevated px-3 py-2 text-sm"
                placeholder="CSKH 1"
              />
            </div>
            <div>
              <label htmlFor="chat-script-1" className="block text-sm">{t("page.system.chatScript1")}</label>
              <textarea
                id="chat-script-1"
                rows={4}
                value={chatScript}
                onChange={(e) => setChatScript(e.target.value)}
                spellCheck={false}
                className="mt-2 w-full rounded border border-border bg-surface-elevated px-3 py-2 font-mono text-xs leading-5"
                placeholder={t("page.system.chatScriptPlaceholder")}
              />
            </div>
            <div>
              <label htmlFor="chat-name-2" className="block text-sm">{t("page.system.chatName2")}</label>
              <input
                id="chat-name-2"
                maxLength={50}
                value={chatName2}
                onChange={(e) => setChatName2(e.target.value)}
                className="mt-1 w-full rounded border border-border bg-surface-elevated px-3 py-2 text-sm"
                placeholder="CSKH 2"
              />
            </div>
            <div>
              <label htmlFor="chat-script-2" className="block text-sm">{t("page.system.chatScript2")}</label>
              <textarea
                id="chat-script-2"
                rows={4}
                value={chatScript2}
                onChange={(e) => setChatScript2(e.target.value)}
                spellCheck={false}
                className="mt-2 w-full rounded border border-border bg-surface-elevated px-3 py-2 font-mono text-xs leading-5"
                placeholder={t("page.system.chatScriptPlaceholder")}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm">{t("page.system.footerText")}</label>
            <textarea
              rows={3}
              value={footertext}
              onChange={(e) => setFootertext(e.target.value)}
              className="mt-1 w-full rounded border border-border bg-surface-elevated px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={update.isPending}
            className="rounded bg-primary px-4 py-2 text-sm text-background disabled:opacity-60"
          >
            {update.isPending ? t("common.updating") : t("common.save")}
          </button>
        </form>
      ) : null}
    </div>
  );
}
