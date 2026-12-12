import { FC } from "react";

import { configs, Content, MarkdownFile, useContent } from "shared/content/Content";
import { Education } from "pages/about/education/Education";
import { Experience } from "pages/about/experience/Experience";
import { Skills } from "pages/about/skills/Skills";
import { VolumeIcon } from "utils/Icons";
import "./About.scss";

export const About: FC = () => {
    const content = useContent(MarkdownFile.About);

    const onPlay = () => {
        const audio = new Audio(configs.common.audioFile);
        audio.play();
    };

    return (
        <div>
            <div className="about-hero">
                <div className="about-photo-col" data-aos="fade-up">
                    <picture>
                        <source type="image/webp" srcSet={configs.common.mainPicture}></source>
                        <source type="image/jpeg" srcSet={configs.common.mainPictureJPG}></source>
                        <img className="about-photo" src={configs.common.mainPicture} alt="profile" />
                    </picture>
                </div>
                <div className="about-bio-col">
                    <h2 className="about-name" data-aos="fade-down">
                        {configs.common.name}
                    </h2>
                    {(configs.common.pronunciation || configs.common.audioFile) && (
                        <div className="about-pronunciation">
                            {configs.common.pronunciation && (
                                <p className="about-pronunciation-text" data-aos="fade" data-aos-delay="200">
                                    {configs.common.pronunciation}
                                </p>
                            )}

                            {configs.common.audioFile && (
                                <button
                                    type="button"
                                    className="about-pronunciation-btn"
                                    aria-label="pronunciation button"
                                    onClick={onPlay}
                                    data-aos="fade"
                                    data-aos-delay="400"
                                >
                                    <VolumeIcon />
                                </button>
                            )}
                        </div>
                    )}
                    <div className="about-bio" data-aos="fade-up" data-aos-delay="400">
                        <Content fontSize="lg">{content.about}</Content>
                    </div>
                </div>
            </div>
            <div className="about-timeline">
                <div className="about-edu-col">
                    <Education />
                </div>
                <div className="about-exp-col">
                    <Experience />
                </div>
            </div>
            <div className="about-skills">
                <Skills />
            </div>
        </div>
    );
};
