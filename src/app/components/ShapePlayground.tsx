"use client";

import React, { useState } from "react";
import { Layout, Card, Button, Typography } from "antd";
import styles from "./ShapePlayground.module.scss";

const { Header, Content } = Layout;
const { Title } = Typography;

type ShapeId =
  | "triangleLeft"
  | "triangleUp"
  | "triangleDown"
  | "triangleRight"
  | "square"
  | "circle"
  | "ellipse"
  | "trapLeft"
  | "rect"
  | "trapRight";

const initialShapes: ShapeId[] = [
  "triangleLeft",
  "triangleUp",
  "triangleDown",
  "triangleRight",
  "square",
  "circle",
  "ellipse",
  "trapLeft",
  "rect",
  "trapRight",
];

const shuffleShapes = (list: ShapeId[]): ShapeId[] => {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const ShapePlayground: React.FC = () => {
  const [shapes, setShapes] = useState<ShapeId[]>(initialShapes);
  const [isTopLayout, setIsTopLayout] = useState<boolean>(true);

  const upperShapes = isTopLayout ? shapes.slice(0, 5) : shapes.slice(5);
  const lowerShapes = isTopLayout ? shapes.slice(5) : shapes.slice(0, 5);


  const handleMoveLeft = () => {
    setShapes((prev) => {
      if (prev.length <= 1) return prev;
      return [...prev.slice(1), prev[0]];
    });
  };

  const handleMoveRight = () => {
    setShapes((prev) => {
      if (prev.length <= 1) return prev;
      return [prev[prev.length - 1], ...prev.slice(0, prev.length - 1)];
    });
  };

  const handleMovePosition = () => {
    setIsTopLayout((prev) => !prev);
  };
  const handleShapeClick = () => {
    setShapes((prev) => shuffleShapes(prev));
  };

  const handleReset = () => {
    setShapes(initialShapes);
    setIsTopLayout(true);
  };

  return (
    <Layout className={styles.root}>
      <div className={styles.inner}>
        <Header className={styles.header}>
          <Title level={2} className={styles.title}>
            Layout &amp; Style
          </Title>
        </Header>

        <Content className={styles.body}>
          <Card className={styles.sectionCard} bordered={false}>
            <div className={styles.controlsRow}>
              <Button
                className={styles.controlButton}
                onClick={handleMoveLeft}
              >
                Move Shape ◀
              </Button>

              <Button
                className={styles.controlButton}
                onClick={handleMoveRight}
              >
                Move Shape ▶
              </Button>

              <Button
                className={styles.controlButton}
                onClick={handleMovePosition}
              >
                Move Position
              </Button>

              <Button
                className={styles.controlButton}
                onClick={handleReset}
              >
                Reset
              </Button>
            </div>


            <div className={styles.shapeGridWrapper}>
              <div className={styles.shapeRow}>
                {upperShapes.map((shape) => (
                  <div
                    key={`upper-${shape}-${Math.random()}`}
                    className={styles.shapeCard}
                    onClick={handleShapeClick}   // คลิกแล้วสุ่มตำแหน่งใหม่
                  >
                    <div className={`${styles.shapeGraphic} ${styles[shape]}`} />
                  </div>
                ))}
              </div>

              <div className={styles.shapeRow}>
                {lowerShapes.map((shape) => (
                  <div
                    key={`lower-${shape}-${Math.random()}`}
                    className={styles.shapeCard}
                    onClick={handleShapeClick}
                  >
                    <div className={`${styles.shapeGraphic} ${styles[shape]}`} />
                  </div>
                ))}
              </div>
            </div>

          </Card>
        </Content>
      </div>
    </Layout>
  );
};

export default ShapePlayground;
