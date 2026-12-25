import React from "react";
import {
  ProgressDetailCard,
  ProgressDetailTitle,
  ProgressDetailValue,
  ProgressDetailSubtitle,
  ProgressDetailMeta,
  ProgressLockBadge,
} from "./ProgressLayoutStyle";

export default function UserProgressCard({
  title,
  value,
  subtitle,
  meta,
  enabled = false,
}) {
  return (
    <ProgressDetailCard>
      <ProgressDetailTitle>{title}</ProgressDetailTitle>
      {enabled ? (
        <>
          <ProgressDetailValue>{value}</ProgressDetailValue>
          <ProgressDetailSubtitle>{subtitle}</ProgressDetailSubtitle>
          {meta ? <ProgressDetailMeta>{meta}</ProgressDetailMeta> : null}
        </>
      ) : (
        <ProgressLockBadge>Disponible en PRO</ProgressLockBadge>
      )}
    </ProgressDetailCard>
  );
}
