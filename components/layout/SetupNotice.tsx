import { isSupabaseConfigured } from "@/lib/env";

/**
 * Shown on first run when Supabase is not configured yet. Renders nothing once
 * configuration is present. Prevents a blank/crashed first-run experience by
 * telling the user exactly what to set up.
 */
export function SetupNotice() {
  if (isSupabaseConfigured) return null;
  return (
    <div className="rounded-md border border-amber-700/60 bg-amber-950/30 p-4 text-sm">
      <p className="font-semibold text-amber-300">설정이 필요합니다</p>
      <p className="mt-2 text-xs leading-5 text-[var(--color-muted)]">
        Supabase 환경변수가 구성되지 않아 로그인/기능이 동작하지 않습니다. 다음을
        설정한 뒤 다시 실행하십시오.
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-[var(--color-muted)]">
        <li>
          웹: 프로젝트 루트의 <code>.env.local</code> 에
          <code> NEXT_PUBLIC_SUPABASE_URL</code>,
          <code> NEXT_PUBLIC_SUPABASE_ANON_KEY</code>,
          <code> SUPABASE_SERVICE_ROLE_KEY</code> 입력
        </li>
        <li>
          데스크톱(exe): 실행 파일 옆 또는 <code>%APPDATA%</code> 앱 폴더에
          <code> .env</code> 파일로 동일 값 입력
        </li>
        <li>
          이후 마이그레이션(0001~0007) 적용, <code>uploads</code> 버킷 생성,
          <code> npm run db:seed</code> 로 최고권한자 계정 생성
        </li>
      </ul>
      <p className="mt-2 text-xs text-[var(--color-muted)]">
        자세한 절차는 README의 배포 체크리스트를 참고하십시오.
      </p>
    </div>
  );
}
