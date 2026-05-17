import { memo, useState, useCallback } from 'react';
import { Box, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import { ExpandMore as ExpandMoreIcon } from '@mui/icons-material';

const FAQSection = memo(({ faqData }) => {
  const [expandedFaq, setExpandedFaq] = useState(false);

  const handleFaqChange = useCallback((panel) => (event, isExpanded) => {
    setExpandedFaq(isExpanded ? panel : false);
  }, []);

  return (
    <Box sx={{ py: '80px', backgroundColor: '#F5F5F5' }}>
      <Box sx={{ px: { md: '70px' } }}>
        <Typography sx={{ fontWeight: 700, textAlign: 'center', mb: 1, fontSize: '1.875rem', lineHeight: '2.25rem', color: '#0A0A0A' }}>
          Need Help? We've Got Answers
        </Typography>
        <Typography sx={{ textAlign: 'center', mb: 6, fontSize: '1rem', color: '#737373', lineHeight: 1.5 }}>
          Explore Our Most Commonly Asked Questions and Find the Information You Need.
        </Typography>

        {faqData.map((faq) => (
          <Accordion
            key={faq.id}
            expanded={expandedFaq === `panel${faq.id}`}
            onChange={handleFaqChange(`panel${faq.id}`)}
            elevation={0}
            sx={{
              backgroundColor: 'transparent',
              borderBottom: '1px solid #E0E0E0',
              '&:before': { display: 'none' },
              '&.Mui-expanded': { margin: 0 },
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: '#737373' }} />} sx={{ px: 0, py: 1 }}>
              <Typography sx={{ fontWeight: 600, fontSize: '0.9rem', color: '#0A0A0A' }}>
                {faq.question}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ px: 0, pb: 2 }}>
              <Typography sx={{ fontSize: '0.875rem', color: '#737373', lineHeight: 1.6 }}>
                {faq.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Box>
  );
});

FAQSection.displayName = 'FAQSection';

export default FAQSection;
