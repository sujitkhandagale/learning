# MySQL — lesson 09: Normalization, types, and relationship modeling

Normalization reduces duplication by giving independent facts one owner. A many-to-many relationship uses a junction table with a key over both references. Choose types from the domain: exact decimal values need DECIMAL, text needs a deliberate character set and collation, and absent data needs an explicit NULL policy. Denormalize only for a measured access pattern and define how copies stay consistent.

## Source files

- [model.sql](model.sql)

## Environment and run instructions

Run model.sql once in a MySQL 8.4+ practice server. It creates a dedicated advanced database; subsequent advanced examples state which database they use.

## Expected result

SQL modeling appears with backend and database tags.

## Exercise

Add a third topic sharing an existing tag without duplicating the tag row.

## Check your approach

Insert one new adv_topics row and one junction row referencing the existing adv_tags ID.

## Watch for this

Normalization is not simply creating more tables. Start from ownership, dependencies, access patterns, and integrity requirements.
