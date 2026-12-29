import styles from "./page.module.css";

// 프로필 편집 페이지는 실습 #4에서 만들 AuthProvider(useAuth)를 사용합니다.
// 완성된 페이지는 5-redirect 브랜치부터 들어 있습니다.
export default function EditPage() {
  return (
    <>
      <h1 className={styles.Heading}>프로필 편집</h1>
      <p>프로필 편집은 실습 #4를 마친 뒤(5-redirect 브랜치부터) 사용할 수 있습니다.</p>
    </>
  );
}
