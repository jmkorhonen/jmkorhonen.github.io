---
title: "Modeling Societal Collapse as a Result of Stingy Support for PhD Students"
author: Janne M. Korhonen
license: Copyright
copyright_year: 2014
date: 2014-03-24 Mon 17:02
layout: single
author_profile: false
toc: true
permalink: /posts/2014/2014-03-24-modeling-societal-collapse-as-a-result-of-stingy-support-for-phd-students/
perma_id: "id201403241702"
redirect_from:
  - /id201403241702/
categories:
  - Articles
  - Archives
tags:
  - "Simulations"
  - "Collapse"
  - "Funny"
  - "Modelling"
original_url: https://jmkorhonen.wpcomstaging.com/2014/03/24/modeling-societal-collapse-as-a-result-of-stingy-support-for-phd-students/
original_status: publish
published: true
---
*Editor's note: [recent publication of a study about the coming collapse of civilizations](http://wmbriggs.com/blog/?p=11927) has most probably encouraged the author to submit this work for review. Due to its nature, we felt it best to present it to the whole world for a thorough peer review.*

A large number of explanations have been proposed to account for the collapse of various historical societies. As Tainter (2014) recently argues, earlier scholars have ascribed collapses to result from elite mismanagement, class conflict, and peasant revolts, while the increased emphasis on environmental issues has inspired modern scholars to suggest that societies have collapsed due to depletion of critical resources, such as soil and forests. Most recently, some studies have suggested that inequality and elite resource consumption leads to societal collapse (Motesharrei et al, in press).

However, these explanations do not focus on what seems to us to be the most pertinent explanation for the collapse of these early societies. It is common knowledge that the earlier societies - examples of which include the Roman Empire, the Mesopotamian civilization, and the Maya civilization - did not possess a modern scientific establishment. As a result, we argue, these societies could not escape their predicaments by developing novel technologies in order to curb elite mismanagement, reduce environmental impacts, or defuse class conflict via widespread Netflix subscriptions.

In particular, environmental literature is well aware of the potential of technology in reducing environmental impacts. From Ehrlich and Holdren (1971), we know that the human impact on the environment can be described by a following equation:

[![Image](http://jmkorhonen.wpcomstaging.com/wp-content/uploads/2014/03/codecogseqn-4.png?w=133)](http://jmkorhonen.wpcomstaging.com/wp-content/uploads/2014/03/codecogseqn-4.png)

where I stands for Impact, P for Population, A for its Affluence, and T for Technology. Improvements in technological efficiency can reduce resource intensiveness, and therefore reduce the variable T (see also Chertow, 2000). Technological change can even allow us to substitute between different resources, as was the case when whale oil business was outcompeted by mineral oils.

Therefore, it stands to reason that improvements in technology could allow us to postpone or even forestall a societal collapse. While "technology" is somewhat difficult to operationalize, a useful proxy may be found from the share of population with the highest academic degree - the doctorate. As an example, countries ranking highest in PhD graduates per capita (as of 2010, in descending order, Switzerland, Sweden, Germany, Finland, Austria, Denmark) typically score highly in various environmental sustainability and related indicators. It may therefore be surmised that PhD education may help societies forestall a coming collapse.

To test this intuition, we develop a simplified computer model. Following the lead of recent studies, we base this model on the well-known Lotka-Volterra or predator-prey model. The additions to this model are as follows: besides renaming the variables (i.e. *P, *"population," and *N, *"nature"), we add a variable *T *or "technology" to represent the stock of useful knowledge available for forestalling collapse - e.g. the variety of computer games available for amusing the lower social strata.

The growth of this variable is dictated by the equation

[![Image](http://jmkorhonen.wpcomstaging.com/wp-content/uploads/2014/03/codecogseqn-5.png?w=150)](http://jmkorhonen.wpcomstaging.com/wp-content/uploads/2014/03/codecogseqn-5.png)

where *Q_PhD* is a constant denoting the share of PhD students in a population and *c* is a constant. Increase in *T* will diminish the environmental impact of the population, or degradation of nature *dN_d* as follows:

[![Image](http://jmkorhonen.wpcomstaging.com/wp-content/uploads/2014/03/codecogseqn-6.png?w=106)](http://jmkorhonen.wpcomstaging.com/wp-content/uploads/2014/03/codecogseqn-6.png)

where a is a constant. Finally, we initialize the system with a fixed initial stock of Nature (*N_init*), and adjust the renewal of natural resources *dN_r *so that it depends on the current stock of Nature and will not cause the stock of Nature to exceed its original maximum:

[![Image](http://jmkorhonen.wpcomstaging.com/wp-content/uploads/2014/03/codecogseqn-7.png?w=204)](http://jmkorhonen.wpcomstaging.com/wp-content/uploads/2014/03/codecogseqn-7.png)

where *b* is a constant. A system dynamics diagram of the model can be found in Figure 1 below. The model has been implemented on NetLogo (Wilensky, 1999), based on a predator-prey model by Wilensky (2005).

[![Image](http://jmkorhonen.wpcomstaging.com/wp-content/uploads/2014/03/screenshot-2014-03-24-16-47-48.png?w=518)](http://jmkorhonen.wpcomstaging.com/wp-content/uploads/2014/03/screenshot-2014-03-24-16-47-48.png)
*Figure 1. System dynamics diagram of the model.*

Results

The results of three representative scenarios are shown below. In the Scenario 1, the society chooses not to support PhD students at all (Q_PhD = 0). As can be seen from the Fig. 2, this forces the society into a cycle of growths and collapses, with a downward trend in the population peaks. We posit that such a scenario - lack of support for PhD students - is as likely a cause for the collapse of historical civilizations as any single reason so far suggested.

[![Image](http://jmkorhonen.wpcomstaging.com/wp-content/uploads/2014/03/screenshot-2014-03-24-16-26-09.png?w=546)](http://jmkorhonen.wpcomstaging.com/wp-content/uploads/2014/03/screenshot-2014-03-24-16-26-09.png)
*Figure 2: Cyclical collapse of a society that does not support PhD students.*

In the Scenario 2, the society chooses to support PhD students rather stingily (Q_PhD = 0.05). Figure 3 shows the results: in this case, the population will suffer from several collapses before stock of technology allows it to transcend the limits of natural stocks.

[![Image](http://jmkorhonen.wpcomstaging.com/wp-content/uploads/2014/03/screenshot-2014-03-24-16-27-03.png?w=549)](http://jmkorhonen.wpcomstaging.com/wp-content/uploads/2014/03/screenshot-2014-03-24-16-27-03.png)
*Figure 3: A cycle of booms and busts, followed by breakout, experienced by a society that offers only limited support to PhD students.*

Finally, in the Scenario 3, the society supports PhD students generously (Fig. 4). Collapse is avoided entirely, allowing the population to grow nearly exponentially.

[![Image](http://jmkorhonen.wpcomstaging.com/wp-content/uploads/2014/03/screenshot-2014-03-24-16-28-35.png?w=546)](http://jmkorhonen.wpcomstaging.com/wp-content/uploads/2014/03/screenshot-2014-03-24-16-28-35.png)
*Figure 4: Near-exponential growth in a society that generously supports PhD students.*

Conclusions

Based on the model described above, we conclude that collapses can occur in a limited system. However, collapse can be avoided with judicious policies. In particular, the model suggests that generous support for PhD students is essential for achieving this goal. We therefore implore policy-makers to adjust policies accordingly; a stipend of 4000 € per month should suffice.

Appendix

The NetLogo model can be downloaded [here](https://www.dropbox.com/s/mukgw9ys5d65s0a/Support_PhD_students_or_else.nlogo). The NetLogo itself can be freely downloaded from [here](http://ccl.northwestern.edu/netlogo/).

References

Chertow, M. R. (2000). The IPAT Equation and Its Variants. *Journal of Industrial Ecology* 4 (4): 13–29. doi:10.1162/10881980052541927.

Ehrlich, Paul R.; Holdren, John P. (1971). Impact of Population Growth.*Science* 171 (3977): 1212–1217. JSTOR 1731166.

Motesharrei, S., Rivas, J., and Kalnay, E. (forthcoming). Human and Nature Dynamics (HANDY): Modeling Inequality and use of Resources in the Collapse or Sustainability of Societies. In press.

Tainter, J. (2014) Commentary of Motesharrei et al. paper to Keith Kloor. [https://blogs.discovermagazine.com/collideascape/2014/03/21/judging-merits-media-hyped-collapse-study/](https://blogs.discovermagazine.com/collideascape/2014/03/21/judging-merits-media-hyped-collapse-study/)

Wilensky, U. (2005). NetLogo Wolf Sheep Predation (System Dynamics) model. [http://ccl.northwestern.edu/netlogo/models/WolfSheepPredation(SystemDynamics).](http://ccl.northwestern.edu/netlogo/models/WolfSheepPredation(SystemDynamics).) Center for Connected Learning and Computer-Based Modeling, Northwestern Institute on Complex Systems, Northwestern University, Evanston, IL.

Wilensky, U. (1999). NetLogo. [http://ccl.northwestern.edu/netlogo/](http://ccl.northwestern.edu/netlogo/). Center for Connected Learning and Computer-Based Modeling, Northwestern Institute on Complex Systems, Northwestern University, Evanston, IL.
