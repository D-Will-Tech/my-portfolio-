
// eslint-disable-next-line no-unused-vars
/* eslint-disable */

import React, { Component } from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { staggerContainer } from "../utils/motion";

const SectionWrapper = (Component, idName) => {
  const WrappedComponent = () => {
    return (
      <motion.section
      variants={staggerContainer()}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25}}
      className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
      id={idName}   
      >

        <span className="hash-span" id={idName}>
          &nbsp;
       </span>


        <Component />
      </motion.section>
    )
  };

    WrappedComponent.displayName = `sectionWrapper(${idName})`
    return WrappedComponent

};

 
export default SectionWrapper;
