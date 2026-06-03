import Image from "next/image";
import React, { useState } from "react";
import styles from "./card.module.css";
import { motion } from "framer-motion";
import cls from "classnames";

const Card = ({
  imageUrl = "/static/clifford.webp",
  size = "medium",
  index,
}) => {
  const [imgSrc, setImgSrc] = useState(imageUrl);

  const classMap = {
    large: styles.lgItem,
    medium: styles.mdItem,
    small: styles.smItem,
  };

  const handleOnError = () => {
    setImgSrc(
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"
    );
  };

  const scale = index === 0 ? { scaleY: 1.05 } : { scale: 1.05 };

  return (
    <div className={styles.container}>
      <motion.div
        className={cls(classMap[size], styles.imgMotionWrapper)}
        whileHover={scale}
        transition={{ duration: 0.2 }}
      >
        <Image
          src={imgSrc}
          alt="Video thumbnail"
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className={styles.cardImg}
          style={{ objectFit: "cover" }}
          onError={handleOnError}
        />
      </motion.div>
    </div>
  );
};

export default Card;