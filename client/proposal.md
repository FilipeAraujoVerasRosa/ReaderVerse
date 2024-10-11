# Proposal for Advanced Functionality: Personalized Statistics Page
### Overview:  
We are proposing the development of the personalised statistics page, which would include detailed insights into users' reading habits. This functionality will grant them yearly statistics, depending on what each user has read or rated. The trend of statistics is aimed at their personal reading and rating patterns, by means of which users would be able to explore what exactly interests them.  
### Key Features:
**1. Yearly Ratings Overview:**  
- Show average ratings given by the user each year.
- Let the users see how their reading habits change, reflecting upon the journey of their reading.

**2. Personal Genre Preferences:**  
- Keep a tab on genres that the user reads in a year and visually present it with a pie chart to the user so that he can keep track of his evolving tastes.

**3. Global Weekly Popular Books (Homepage Feature):**  
- On the Home page, will be a featured section titled Global Weekly Popular Books.
- This will showcase trending books from around the world, so readers might get introduced to what is popular at a particular moment.

### Technical Implementation:
**1. Data Collection:**  
- Extract user-specific data about books they have either rated or read during a particular year using entities like Book, Review, User.

**2. Database Design:**  
- Implement an entity called UserStatistics that would store the pre-calculated data for each user regarding the following: average ratings by year and genre, most frequently read genres, etc.
- **Global Statistics:** Create a GlobalStatistics entity that would track and display the weekly trending books.  

**3. Frontend Implementation:**
- **Personalised statistics page:**  Each user should have their own statistics page, where they could filter and navigate through their data for different years.
- **Home page implementation:** Show on the home page a "Trending This Week" section, showcasing globally trending books in a fun format.
