import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-background px-6 text-center">
    <p className="text-[13px] font-bold text-primary">404</p>
    <h1 className="text-[20px] font-extrabold text-foreground">화면을 찾지 못했어요</h1>
    <p className="text-[13px] text-muted-foreground">
      주소가 바뀌었거나 없는 화면이에요. 처음 화면으로 돌아가 볼까요?
    </p>
    <Link
      to="/"
      className="mt-2 rounded-xl bg-primary px-5 py-3 text-[14px] font-bold text-primary-foreground"
    >
      처음 화면으로 가기
    </Link>
  </div>
);

export default NotFound;
