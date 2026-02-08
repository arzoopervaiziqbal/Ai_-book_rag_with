import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '5ff'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '5ba'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'a2b'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', 'c3c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '156'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '88c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '000'),
    exact: true
  },
  {
    path: '/blog',
    component: ComponentCreator('/blog', 'eb4'),
    exact: true
  },
  {
    path: '/blog/archive',
    component: ComponentCreator('/blog/archive', '182'),
    exact: true
  },
  {
    path: '/blog/authors',
    component: ComponentCreator('/blog/authors', '0b7'),
    exact: true
  },
  {
    path: '/blog/authors/arzoo',
    component: ComponentCreator('/blog/authors/arzoo', '5c8'),
    exact: true
  },
  {
    path: '/blog/first-blog-post',
    component: ComponentCreator('/blog/first-blog-post', '72a'),
    exact: true
  },
  {
    path: '/blog/first-blog-post',
    component: ComponentCreator('/blog/first-blog-post', '89a'),
    exact: true
  },
  {
    path: '/blog/mdx-blog-post',
    component: ComponentCreator('/blog/mdx-blog-post', 'e9f'),
    exact: true
  },
  {
    path: '/blog/tags',
    component: ComponentCreator('/blog/tags', '287'),
    exact: true
  },
  {
    path: '/blog/tags/ai',
    component: ComponentCreator('/blog/tags/ai', '3e1'),
    exact: true
  },
  {
    path: '/blog/tags/docusaurus',
    component: ComponentCreator('/blog/tags/docusaurus', '85c'),
    exact: true
  },
  {
    path: '/blog/tags/humanoid',
    component: ComponentCreator('/blog/tags/humanoid', '55a'),
    exact: true
  },
  {
    path: '/blog/tags/interactive',
    component: ComponentCreator('/blog/tags/interactive', 'e65'),
    exact: true
  },
  {
    path: '/blog/tags/mdx',
    component: ComponentCreator('/blog/tags/mdx', '3e2'),
    exact: true
  },
  {
    path: '/blog/tags/physical-ai',
    component: ComponentCreator('/blog/tags/physical-ai', '587'),
    exact: true
  },
  {
    path: '/blog/tags/robotics',
    component: ComponentCreator('/blog/tags/robotics', '6ae'),
    exact: true
  },
  {
    path: '/blog/welcome',
    component: ComponentCreator('/blog/welcome', 'd2b'),
    exact: true
  },
  {
    path: '/markdown-page',
    component: ComponentCreator('/markdown-page', '3d7'),
    exact: true
  },
  {
    path: '/docs',
    component: ComponentCreator('/docs', '8c5'),
    routes: [
      {
        path: '/docs',
        component: ComponentCreator('/docs', 'c51'),
        routes: [
          {
            path: '/docs',
            component: ComponentCreator('/docs', '234'),
            routes: [
              {
                path: '/docs/category/tutorial---extras',
                component: ComponentCreator('/docs/category/tutorial---extras', '9ad'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 01 Introduction to Physical AI',
                component: ComponentCreator('/docs/Chapter 01 Introduction to Physical AI', '43b'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 02 Embodied Intelligence and Humanoid Robots',
                component: ComponentCreator('/docs/Chapter 02 Embodied Intelligence and Humanoid Robots', 'ec0'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 03 Sensors and Perception in Physical AI',
                component: ComponentCreator('/docs/Chapter 03 Sensors and Perception in Physical AI', '037'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 04 ROS 2 – The Robotic Nervous System',
                component: ComponentCreator('/docs/Chapter 04 ROS 2 – The Robotic Nervous System', '1f5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 05 Programming Robots with ROS 2 and Python',
                component: ComponentCreator('/docs/Chapter 05 Programming Robots with ROS 2 and Python', '537'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 06 Robot Simulation and Digital Twins with Gazebo',
                component: ComponentCreator('/docs/Chapter 06 Robot Simulation and Digital Twins with Gazebo', 'e09'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 07 High-Fidelity Visualization with Unity',
                component: ComponentCreator('/docs/Chapter 07 High-Fidelity Visualization with Unity', 'd96'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 08 NVIDIA Isaac and the AI Robot Brain',
                component: ComponentCreator('/docs/Chapter 08 NVIDIA Isaac and the AI Robot Brain', 'cf2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 09 Navigation, SLAM, and Autonomous Movement',
                component: ComponentCreator('/docs/Chapter 09 Navigation, SLAM, and Autonomous Movement', '34f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter10 Vision-Language-Action and Conversational Robotics',
                component: ComponentCreator('/docs/Chapter10 Vision-Language-Action and Conversational Robotics', '53c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/intro',
                component: ComponentCreator('/docs/intro', '61d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/tutorial-extras/manage-docs-versions',
                component: ComponentCreator('/docs/tutorial-extras/manage-docs-versions', '978'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/tutorial-extras/translate-your-site',
                component: ComponentCreator('/docs/tutorial-extras/translate-your-site', 'f9a'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', 'e5f'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
