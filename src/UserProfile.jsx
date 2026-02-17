import style from "./userProfile.module.css";

function UserProfile() {
  return (
    <>
      <h1 className={style.heading}>User Profile</h1>
     <div className={style.card}></div>
      <img className={style.img}
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVNN58XFDLxdqtwwWRSE924NjtuSryXFGxjg&s"
        alt="profile"
      />

<div className={style.textWrap}></div>
      <h4>Styled Components</h4>
      <p>Software developer</p>
    </>
  );
}

export default UserProfile;
