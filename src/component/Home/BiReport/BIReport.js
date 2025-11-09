import React, { useState, useEffect } from 'react';
import { models, Report, Embed, service } from 'powerbi-client';
import { PowerBIEmbed } from 'powerbi-client-react';
import "../../../Assets/demo.css";
const sampleReportUrl = 'https://aka.ms/CaptureViewsReportEmbedConfig';

function PowerBIReport() {
  const [report, setReport] = useState();
  const [isEmbedded, setIsEmbedded] = useState(false);

  const [sampleReportConfig, setReportConfig] = useState({
    type: 'report',
    embedUrl: undefined,
    tokenType: models.TokenType.Embed,
    accessToken: undefined,
    settings: undefined,
  });

  const eventHandlersMap = new Map([
    ['loaded', () => console.log('Report has loaded')],
    ['rendered', () => console.log('Report has rendered')],
    ['error', (event) => {
      if (event) {
        console.error(event.detail);
      }
    }],
    // Add more event handlers as needed
  ]);

  useEffect(() => {
    // Embed the report on component mount
    embedReport();
  }, []); // Empty dependency array to ensure this effect runs only once

  const embedReport = async () => {
    console.log('Embedding the report');

    // Fetch the embed config from the service
    const reportConfigResponse = await fetch(sampleReportUrl);

    if (!reportConfigResponse?.ok) {
      console.error(`Failed to fetch config for report. Status: ${reportConfigResponse.status} ${reportConfigResponse.statusText}`);
      return;
    }

    const reportConfig = await reportConfigResponse.json();

    // Update the reportConfig to embed the PowerBI report
    setReportConfig({
      ...sampleReportConfig,
      embedUrl: reportConfig.EmbedUrl,
      accessToken: reportConfig.EmbedToken.Token,
    });
    setIsEmbedded(true);
  };

  return (
   <section id="">
       <div className="report-container" style={{ width: '100%', height: '800px' }}>
          {isEmbedded && (
            <div style={{ width: '100%', height: '800px' }}>
              <PowerBIEmbed
                embedConfig={sampleReportConfig}
                eventHandlers={eventHandlersMap}
                cssClassName="report-iframe"
                getEmbeddedComponent={(embedObject) => {
                  console.log(`Embedded object of type "${embedObject.embedtype}" received`);
                  setReport(embedObject);
                }}
              />
            </div>
          )}
        </div>
        </section>
      );
}

export default PowerBIReport;
