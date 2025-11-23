import type { Schema, Struct } from '@strapi/strapi';

export interface SectionsAutomationDelivery extends Struct.ComponentSchema {
  collectionName: 'components_sections_automation_deliveries';
  info: {
    displayName: 'Automation Delivery';
  };
  attributes: {
    Description: Schema.Attribute.RichText;
    Title: Schema.Attribute.String;
  };
}

export interface SectionsHeroSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_hero_sections';
  info: {
    displayName: 'Hero Section';
    icon: 'house';
  };
  attributes: {
    Heading: Schema.Attribute.String;
    Subheading: Schema.Attribute.Text;
  };
}

export interface SectionsIntroSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_intro_sections';
  info: {
    displayName: 'Intro Section';
  };
  attributes: {
    Heading: Schema.Attribute.String;
  };
}

export interface SectionsStatsSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_stats_sections';
  info: {
    displayName: 'Stats Section';
  };
  attributes: {
    Description: Schema.Attribute.Text;
    Percentage: Schema.Attribute.Integer;
    Title: Schema.Attribute.String;
  };
}

export interface SectionsStepsSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_steps_sections';
  info: {
    displayName: 'Steps Section';
  };
  attributes: {
    Description: Schema.Attribute.RichText;
    Number: Schema.Attribute.Integer;
    Title: Schema.Attribute.String;
  };
}

export interface SharedOpenGraph extends Struct.ComponentSchema {
  collectionName: 'components_shared_open_graphs';
  info: {
    displayName: 'openGraph';
    icon: 'project-diagram';
  };
  attributes: {
    ogDescription: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    ogImage: Schema.Attribute.Media<'images'>;
    ogTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    ogType: Schema.Attribute.String;
    ogUrl: Schema.Attribute.String;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'seo';
    icon: 'search';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    keywords: Schema.Attribute.Text;
    metaDescription: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
        minLength: 50;
      }>;
    metaImage: Schema.Attribute.Media<'images'>;
    metaRobots: Schema.Attribute.String;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    metaViewport: Schema.Attribute.String;
    openGraph: Schema.Attribute.Component<'shared.open-graph', false>;
    structuredData: Schema.Attribute.JSON;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'sections.automation-delivery': SectionsAutomationDelivery;
      'sections.hero-section': SectionsHeroSection;
      'sections.intro-section': SectionsIntroSection;
      'sections.stats-section': SectionsStatsSection;
      'sections.steps-section': SectionsStepsSection;
      'shared.open-graph': SharedOpenGraph;
      'shared.seo': SharedSeo;
    }
  }
}
