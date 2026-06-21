FROM python:3.13.2-bookworm

WORKDIR /usr/src/homifi_backend

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

RUN apt-get update
RUN apt install -y netcat-traditional

RUN pip install --upgrade pip

COPY ./requirements.txt .

RUN pip install -r requirements.txt

COPY ./entrypoint.sh .

RUN sed -i 's/\r$//g' /usr/src/homifi_backend/entrypoint.sh

RUN chmod +x /usr/src/homifi_backend/entrypoint.sh

COPY . .

ENTRYPOINT ["/usr/src/homifi_backend/entrypoint.sh"]