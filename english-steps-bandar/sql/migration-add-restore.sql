-- لمن شغّل النسخة السابقة من schema.sql فقط
alter table students add column recovery_hash text;
alter table progress add column state text;
create index students_recovery on students(recovery_hash);
